require('dotenv').config();

const express = require('express');
const app = express();
const port = 3000;
const db = require('./database');
const productoRoutes = require('./routes/productoRoutes');
const compraRoutes = require('./routes/compraRoutes');

db.getConnection((err, connection) => {
    if (err) {
        console.error('Error al conectar con MySQL:', err);
        return;
    }

    console.log('Conectado a MySQL correctamente');
    connection.release();
});

app.use(express.json());
app.use('/api/productos', productoRoutes);
app.use('/api/compras', compraRoutes);
const path = require('path');

app.use(express.static(path.join(__dirname, '../frontend/public')));

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});