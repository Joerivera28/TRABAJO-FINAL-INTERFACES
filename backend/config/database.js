const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tienda_videojuegos'
});

const db = pool.promise();

const probarConexion = async () => {
  try {
    await db.query('SELECT 1');
    console.log('📦 Conexión a la base de datos SQL exitosa');
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error.message);
    throw error;
  }
};

module.exports = db;
module.exports.probarConexion = probarConexion;