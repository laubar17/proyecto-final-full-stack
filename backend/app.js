require('dotenv').config();

const express = require('express');
const app = express();
const port = 3000;
const mysql = require('mysql2');

// Abrimos la conexión con MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: false,
    allowPublicKeyRetrieval: true
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('Error al conectar con MySQL:', err);
        return;
    }

    console.log('Conectado a MySQL correctamente');
    connection.release();
});

app.use(express.json());
const path = require('path');

app.use(express.static(path.join(__dirname, '../frontend/public')));

app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: 'Nuestra tienda funciona correctamente' });
});

app.get('/api/productos', (req, res) => {
    db.query('SELECT * FROM productos', (err, resultados) => {
        if (err) {
            console.error('Error al obtener productos:', err);
            return res.status(500).json({
                error: 'Error al consultar los productos'
            });
        }

        res.json(resultados);
    });
});

app.get('/api/productos/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'SELECT * FROM productos WHERE id_producto = ?',
        [id],
        (err, resultados) => {
            if (err) {
                console.error('Error al obtener el producto:', err);
                return res.status(500).json({
                    error: 'Error al consultar el producto'
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    error: 'Producto no encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
});

app.get('/api/productos/:id/stock', (req, res) => {
    const id = req.params.id;

    db.query(
        'SELECT nombre, stock FROM productos WHERE id_producto = ?',
        [id],
        (err, resultados) => {
            if (err) {
                console.error('Error al consultar el stock:', err);
                return res.status(500).json({
                    error: 'Error al consultar el stock'
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    error: 'Producto no encontrado'
                });
            }

            res.json(resultados[0]);
        }
    );
});



app.post('/api/compras', async (req, res) => {
    const productosRecibidos = req.body.productos;

    // 1. Validar que el carrito no esté vacío
    if (!Array.isArray(productosRecibidos) || productosRecibidos.length === 0) {
        return res.status(400).json({
            error: 'El carrito está vacío'
        });
    }

    // 2. Validar los datos recibidos
    for (const producto of productosRecibidos) {
        if (
            !Number.isSafeInteger(producto.id_producto) ||
            !Number.isSafeInteger(producto.cantidad) ||
            producto.id_producto <= 0 ||
            producto.cantidad <= 0
        ) {
            return res.status(400).json({
                error: 'Los datos de los productos no son válidos'
            });
        }
    }

    // 3. Unificar productos repetidos
    const cantidades = new Map();

    for (const producto of productosRecibidos) {
        const id = producto.id_producto;
        cantidades.set(id, (cantidades.get(id) || 0) + producto.cantidad);
    }

    const productos = Array.from(cantidades, ([id_producto, cantidad]) => ({
        id_producto,
        cantidad
    }));

    let connection;

    try {
        // 4. Obtener una conexión y comenzar la transacción
        connection = await db.promise().getConnection();
        await connection.beginTransaction();

        const ids = productos.map(p => p.id_producto);
        const placeholders = ids.map(() => '?').join(',');

        // 5. Consultar los productos y bloquear sus filas
        const [resultados] = await connection.execute(
            `SELECT id_producto, nombre, precio, stock
             FROM productos
             WHERE id_producto IN (${placeholders})
             FOR UPDATE`,
            ids
        );

        if (resultados.length !== productos.length) {
            throw Object.assign(
                new Error('Uno o más productos no existen'),
                { status: 400 }
            );
        }

        // 6. Verificar el stock
        for (const producto of productos) {
            const productoBD = resultados.find(
                p => p.id_producto === producto.id_producto
            );

            if (producto.cantidad > productoBD.stock) {
                throw Object.assign(
                    new Error(`Stock insuficiente para ${productoBD.nombre}`),
                    { status: 400 }
                );
            }
        }

        // 7. Calcular el total en centavos
        let totalCentavos = 0;

        for (const producto of productos) {
            const productoBD = resultados.find(
                p => p.id_producto === producto.id_producto
            );

            const precioCentavos = Math.round(
                Number(productoBD.precio) * 100
            );

            totalCentavos += precioCentavos * producto.cantidad;
        }

        const total = (totalCentavos / 100).toFixed(2);

        // 8. Registrar la compra
        const [compra] = await connection.execute(
            'INSERT INTO compras (total) VALUES (?)',
            [total]
        );

        const idCompra = compra.insertId;

        // 9. Registrar los detalles y descontar el stock
        for (const producto of productos) {
            const productoBD = resultados.find(
                p => p.id_producto === producto.id_producto
            );

            await connection.execute(
                `INSERT INTO detalle_compra
                 (id_compra, id_producto, cantidad, precio_unitario)
                 VALUES (?, ?, ?, ?)`,
                [
                    idCompra,
                    producto.id_producto,
                    producto.cantidad,
                    productoBD.precio
                ]
            );

            await connection.execute(
                `UPDATE productos
                 SET stock = stock - ?
                 WHERE id_producto = ?`,
                [producto.cantidad, producto.id_producto]
            );
        }

        // 10. Confirmar la transacción
        await connection.commit();

        res.status(201).json({
            mensaje: 'Compra registrada correctamente',
            id_compra: idCompra,
            total: Number(total)
        });

    } catch (err) {
        // Si algo falla, deshacer todas las operaciones
        if (connection) {
            await connection.rollback();
        }

        console.error('Error al registrar la compra:', err);

        res.status(err.status || 500).json({
            error: err.status ? err.message : 'Error al procesar la compra'
        });

    } finally {
        // Devolver la conexión al pool
        if (connection) {
            connection.release();
        }
    }
});

app.get('/api/compras/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        `SELECT
            c.id_compra,
            c.fecha,
            c.total,
            dc.id_producto,
            p.nombre,
            dc.cantidad,
            dc.precio_unitario,
            (dc.cantidad * dc.precio_unitario) AS subtotal
        FROM compras c
        INNER JOIN detalle_compra dc
            ON c.id_compra = dc.id_compra
        INNER JOIN productos p
            ON dc.id_producto = p.id_producto
        WHERE c.id_compra = ?`,
        [id],
        (err, resultados) => {
            if (err) {
                console.error('Error al consultar la compra:', err);
                return res.status(500).json({
                    error: 'Error al consultar la compra'
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    error: 'Compra no encontrada'
                });
            }

            res.json({
                id_compra: resultados[0].id_compra,
                fecha: resultados[0].fecha,
                total: resultados[0].total,
                productos: resultados.map(producto => ({
                    id_producto: producto.id_producto,
                    nombre: producto.nombre,
                    cantidad: producto.cantidad,
                    precio_unitario: producto.precio_unitario,
                    subtotal: producto.subtotal
                }))
            });
        }
    );
});


app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});