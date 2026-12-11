const db = require('../database');

const registrarCompra = async (req, res) => {
    const productosRecibidos = req.body.productos;

    // Validar que el carrito no esté vacío
    if (!Array.isArray(productosRecibidos) || productosRecibidos.length === 0) {
        return res.status(400).json({
            error: 'El carrito está vacío'
        });
    }

    // Validar los datos recibidos
   for (const producto of productosRecibidos) {
    if (
        producto === null ||
        typeof producto !== 'object' ||
        Array.isArray(producto) ||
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

    // Unificar productos repetidos
    const cantidades = new Map();

    for (const producto of productosRecibidos) {
        const id = producto.id_producto;
        const nuevaCantidad = (cantidades.get(id) || 0) + producto.cantidad;

        if (!Number.isSafeInteger(nuevaCantidad)) {
            return res.status(400).json({
                error: 'La cantidad solicitada es demasiado grande'
            });
        }

        cantidades.set(id, nuevaCantidad);
    }

    const productos = Array.from(cantidades, ([id_producto, cantidad]) => ({
        id_producto,
        cantidad
    }));

    let connection;

    try {
        // Obtener conexión y comenzar transacción
        connection = await db.promise().getConnection();
        await connection.beginTransaction();

        const ids = productos.map(p => p.id_producto);
        const placeholders = ids.map(() => '?').join(',');

        // Consultar productos y bloquear sus filas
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

        // Verificar stock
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

        // Calcular total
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

        // Registrar compra
        const [compra] = await connection.execute(
            'INSERT INTO compras (total) VALUES (?)',
            [total]
        );

        const idCompra = compra.insertId;

        // Registrar detalles y descontar stock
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

        // Confirmar transacción
        await connection.commit();

        res.status(201).json({
            mensaje: 'Compra registrada correctamente',
            id_compra: idCompra,
            total: Number(total)
        });

    } catch (err) {
        if (connection) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error('Error al deshacer la compra:', rollbackError);
            }
        }

        console.error('Error al registrar la compra:', err);

        res.status(err.status || 500).json({
            error: err.status ? err.message : 'Error al procesar la compra'
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// Consultar una compra por ID
const obtenerCompraPorId = (req, res) => {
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
};

module.exports = {
    registrarCompra,
    obtenerCompraPorId
};