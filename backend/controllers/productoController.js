const db = require('../database');

const obtenerProductos = (req, res) => {
    db.query('SELECT * FROM productos', (err, resultados) => {
        if (err) {
            console.error('Error al obtener productos:', err);
            return res.status(500).json({
                error: 'Error al consultar los productos'
            });
        }

        res.json(resultados);
    });
};

const obtenerProductosPorID = (req, res) => {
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
};

const consultarStock = (req, res) => {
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
};

module.exports = {
    obtenerProductos,
    obtenerProductosPorID,
    consultarStock
};
    
