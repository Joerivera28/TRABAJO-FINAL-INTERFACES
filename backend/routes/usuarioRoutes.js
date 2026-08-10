const express = require('express');
const router = express.Router();

const {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuarioController');

const { validarUsuario } = require('../middleware/validaciones');

router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuario);
router.post('/', validarUsuario, crearUsuario);
router.put('/:id', validarUsuario, actualizarUsuario);
router.delete('/:id', eliminarUsuario);

module.exports = router;
