function validarJuego(req, res, next) {
  const { titulo, desarrolladora, genero } = req.body;

  if (!titulo || !desarrolladora || !genero) {
    return res.status(400).json({
      error: 'Título, desarrolladora y género son obligatorios'
    });
  }

  next();
}

function validarUsuario(req, res, next) {
  const { nombre, correo } = req.body;

  if (!nombre || !correo) {
    return res.status(400).json({
      error: 'Nombre y correo son obligatorios'
    });
  }

  if (!correo.includes('@')) {
    return res.status(400).json({
      error: 'El correo no tiene un formato válido'
    });
  }

  next();
}

function validarReserva(req, res, next) {
  const { id_usuario, id_juego } = req.body;

  if (!id_usuario || !id_juego) {
    return res.status(400).json({
      error: 'id_usuario e id_juego son obligatorios'
    });
  }

  next();
}

module.exports = {
  validarJuego,
  validarUsuario,
  validarReserva
};