const express = require('express');
const router = express.Router();

const {
  obtenerJuegos,
  obtenerJuego,
  crearJuego,
  actualizarJuego,
  eliminarJuego
} = require('../controllers/juegoController');

const { validarJuego } = require('../middleware/validaciones');

router.get('/', obtenerJuegos);
router.get('/:id', obtenerJuego);
router.post('/', validarJuego, crearJuego);
router.put('/:id', validarJuego, actualizarJuego);
router.delete('/:id', eliminarJuego);

module.exports = router;