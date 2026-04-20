CREATE DATABASE IF NOT EXISTS encuesta_db;

USE encuesta_db;

CREATE TABLE IF NOT EXISTS respuestas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    edad INT NOT NULL,
    programa VARCHAR(100),
    tipo_usuario ENUM('estudiante', 'visitante') NOT NULL,
    genero VARCHAR(50),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);