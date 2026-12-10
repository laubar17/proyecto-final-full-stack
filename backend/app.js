const express = require('express');
const app = express();
const port = 3000;
const mysql = require('mysql2');

//Abrimos la coneción con MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:'Yosoylaubar17',
    database: 'tienda',
    port: 3306,
    ssl: false,
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.error('Error al conectar con MySQL:', err);
        return;
    }

    console.log('Conectado a MySQL correctamente');
});



app.use(express.static('public'));

app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Nuestra tienda funciona correctamente'});
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})