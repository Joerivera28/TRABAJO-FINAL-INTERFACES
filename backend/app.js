const express = require('express');
const cors = require('cors');
const path = require('path');

const { probarConexion } = require('./config/database');
const juegoRoutes = require('./routes/juegoRoutes'); // ➔ Cambiado de libroRoutes a juegoRoutes
const usuarioRoutes = require('./routes/usuarioRoutes');
const reservaRoutes = require('./routes/alquilerRoutes');
const manejarErrores = require('./middleware/errores');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/api', (req, res) => {
  res.json({
    mensaje: 'API de Tienda de Videojuegos (CyberGames) funcionando',
    endpoints: ['/api/juegos', '/api/usuarios', '/api/reservas']
  });
});

app.use('/api/juegos', juegoRoutes); // ➔ Cambiado la ruta de /api/libros a /api/juegos
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/reservas', reservaRoutes);

app.use(manejarErrores);

async function iniciarServidor() {
  try {
    await probarConexion();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  }
}

iniciarServidor();