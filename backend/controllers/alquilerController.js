const db = require('../config/database');

const obtenerReservas = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        r.id_reserva, 
        u.nombre AS usuario, 
        j.titulo AS juego, 
        r.fecha_reserva, 
        r.estado 
      FROM reservas r
      JOIN usuarios u ON r.id_usuario = u.id_usuario
      JOIN juegos j ON r.id_juego = j.id_juego
      ORDER BY r.id_reserva DESC
    `);
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener reservas:", error);
    res.status(500).json({ error: error.message });
  }
};

const crearReserva = async (req, res) => {
  try {
    const { id_usuario, id_juego } = req.body;

    if (!id_usuario || !id_juego) {
      return res.status(400).json({ error: 'Faltan los campos id_usuario o id_juego' });
    }

    const [result] = await db.query(
      'INSERT INTO reservas (id_usuario, id_juego, fecha_reserva, estado) VALUES (?, ?, NOW(), ?)',
      [id_usuario, id_juego, 'ACTIVA']
    );

    res.json({ success: true, message: 'Reserva registrada con éxito', id: result.insertId });
  } catch (error) {
    console.error("Error al crear reserva:", error);
    res.status(500).json({ error: error.message });
  }
};

const eliminarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM reservas WHERE id_reserva = ?', [id]);
    res.json({ success: true, message: 'Reserva eliminada' });
  } catch (error) {
    console.error("Error al eliminar reserva:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  obtenerReservas,
  crearReserva,
  eliminarReserva
};