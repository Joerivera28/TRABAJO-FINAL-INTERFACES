const db = require('../config/database');

async function obtenerUsuarios(req, res, next) {
  try {
    const [rows] = await db.query(
      'SELECT id_usuario, nombre, correo, telefono, fecha_registro FROM usuarios ORDER BY id_usuario DESC'
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

async function obtenerUsuario(req, res, next) {
  try {
    const [rows] = await db.query(
      `SELECT id_usuario, nombre, correo, telefono, fecha_registro
       FROM usuarios WHERE id_usuario = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
}

async function crearUsuario(req, res, next) {
  try {
    const { nombre, correo, telefono, password } = req.body;

    const [result] = await db.query(
      `INSERT INTO usuarios (nombre, correo, telefono, password)
       VALUES (?, ?, ?, ?)`,
      [nombre, correo, telefono || null, password || '123456']
    );

    res.status(201).json({
      mensaje: 'Usuario creado correctamente',
      id_usuario: result.insertId
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El correo ya está registrado' });
    }
    next(error);
  }
}

async function actualizarUsuario(req, res, next) {
  try {
    const { nombre, correo, telefono, password } = req.body;

    const [result] = await db.query(
      `UPDATE usuarios
       SET nombre = ?, correo = ?, telefono = ?, password = COALESCE(?, password)
       WHERE id_usuario = ?`,
      [nombre, correo, telefono || null, password || null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ mensaje: 'Usuario actualizado correctamente' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El correo ya está registrado' });
    }
    next(error);
  }
}

async function eliminarUsuario(req, res, next) {
  try {
    const [result] = await pool.query(
      'DELETE FROM usuarios WHERE id_usuario = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ mensaje: 'Usuario eliminado correctamente' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
