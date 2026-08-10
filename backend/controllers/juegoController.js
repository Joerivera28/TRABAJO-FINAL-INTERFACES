const db = require('../config/database');

async function obtenerJuegos(req, res, next) {
  try {
    const [rows] = await db.query(
      'SELECT id_juego, titulo, desarrolladora, genero, anio_lanzamiento, disponible FROM juegos ORDER BY id_juego DESC'
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

async function obtenerJuego(req, res, next) {
  try {
    const [rows] = await db.query(
      `SELECT id_juego, titulo, desarrolladora, genero, anio_lanzamiento, disponible
       FROM juegos WHERE id_juego = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
}

async function crearJuego(req, res, next) {
  try {
    const { titulo, desarrolladora, genero, anio_lanzamiento, disponible } = req.body;

    const [result] = await db.query(
      `INSERT INTO juegos (titulo, desarrolladora, genero, anio_lanzamiento, disponible)
       VALUES (?, ?, ?, ?, ?)`,
      [titulo, desarrolladora || null, genero || null, anio_lanzamiento || null, disponible !== undefined ? disponible : 1]
    );

    res.status(201).json({
      mensaje: 'Juego creado correctamente',
      id_juego: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function actualizarJuego(req, res, next) {
  try {
    const { titulo, desarrolladora, genero, anio_lanzamiento, disponible } = req.body;

    const [result] = await db.query(
      `UPDATE juegos
       SET titulo = ?, desarrolladora = ?, genero = ?, anio_lanzamiento = ?, disponible = ?
       WHERE id_juego = ?`,
      [titulo, desarrolladora, genero, anio_lanzamiento, disponible, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }

    res.json({ mensaje: 'Juego actualizado correctamente' });
  } catch (error) {
    next(error);
  }
}

async function eliminarJuego(req, res, next) {
  try {
    const [result] = await db.query(
      'DELETE FROM juegos WHERE id_juego = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Juego no encontrado' });
    }

    res.json({ mensaje: 'Juego eliminado correctamente' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerJuegos,
  obtenerJuego,
  crearJuego,
  actualizarJuego,
  eliminarJuego
};