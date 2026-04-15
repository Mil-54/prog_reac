const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/miBaseDatos')
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.log(err));

// Rutas
const rutasProductos = require('./routes/productos');
app.use('/api/productos', rutasProductos);

// Ruta de prueba
app.get('/', (req, res) => {
    res.send("Servidor funcionando");
});

// Puerto
app.listen(5000, () => {
    console.log("Servidor corriendo en puerto 5000");
});
