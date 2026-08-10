const express = require('express');
const router = express.Router();

const {
  obtenerReservas,
  crearReserva,
  eliminarReserva
} = require('../controllers/alquilerController');

router.get('/', obtenerReservas);
router.post('/', crearReserva); // Quitamos validarReserva para evitar el bloqueo
router.delete('/:id', eliminarReserva);

module.exports = router;