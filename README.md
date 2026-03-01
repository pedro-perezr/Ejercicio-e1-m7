🛠️ E1-M7 Ejercicio
Configuración de la Conexión a la Base de Datos 🐘

Objetivo: Aprender el proceso fundamental para conectar una aplicación Node.js a una base de datos PostgreSQL. Utilizarás el paquete pg, la librería estándar para esta tarea, y configurarás un "pool" de conexiones, que es la práctica recomendada para gestionar las conexiones de manera eficiente y robusta.

Tecnologias usadas

Node.js
PostgreSQL
pg
dotenv

Crea un archivo .env en la raiz del proyecto con tus credenciales:
DB_USER=tu_usuario
DB_HOST=tu_host
DB_DATABASE=tu_base_de_datos
DB_PASSWORD=tu_contrasena
DB_PORT=5432


Uso:
node db-connect.js

Si todo sale bien deberias ver: "Conexion exitosa a PostgreSQL"
