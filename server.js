
const express = require('express');

const app = express();

app.use(express.json());

// Importar las rutas de vocales
const vocalesRoutes = require('./routes/vocalesRoutes');

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenidos a la API de LearnKids',
        descripcion: 'Servicio web educativo para niños de 3 a 7 años',
        estado: 'Funcionando correctamente'
    });
});

// Registrar las rutas de vocales
app.use('/api/vocales', vocalesRoutes);

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor LearnKids funcionando en http://localhost:${PORT}`);
});
