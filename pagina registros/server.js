const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Conexión a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Tu contraseña de MySQL
    database: 'encuesta_db'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Error de conexión:', err.message);
        return;
    }
    console.log('✅ Conectado a MySQL');
});

// Ruta para guardar respuestas
app.post('/api/guardar', (req, res) => {
    const { nombre, edad, programa, tipoUsuario, genero } = req.body;
    
    const sql = `INSERT INTO respuestas (nombre, edad, programa, tipo_usuario, genero) 
                 VALUES (?, ?, ?, ?, ?)`;
    
    db.query(sql, [nombre, edad, programa, tipoUsuario, genero], (err, result) => {
        if (err) {
            console.error('❌ Error al guardar:', err.message);
            return res.status(500).json({ mensaje: 'Error al guardar' });
        }
        res.json({ mensaje: '✅ Respuesta guardada correctamente', id: result.insertId });
    });
});

// Ruta para ver respuestas
app.get('/api/respuestas', (req, res) => {
    db.query('SELECT * FROM respuestas ORDER BY fecha_registro DESC', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});