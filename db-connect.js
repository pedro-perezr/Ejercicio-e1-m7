require('dotenv').config();

const { Pool } = require('pg');

// ATENCION: Las credenciales deben crearse aparte
// Para eso debes crear un archivo .env en la raiz de tu proyecto, y ahi pegas lo siguiente pero reemplazando con tus datos:
// DB_USER=tu_usuario
// DB_HOST=tu_host
// DB_DATABASE=tu_base_de_datos
// DB_PASSWORD=tu_contrasena
// DB_PORT=5432

const configuracion = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
};

const pool = new Pool(configuracion);

async function verificarConexion() {
  try {
    const client = await pool.connect();
    console.log('Conexion exitosa a PostgreSQL ✅');
    client.release();
  } catch (err) {
    console.error('Error al conectar ❌:', err);
  } finally {
    await pool.end();
  }
}

verificarConexion();