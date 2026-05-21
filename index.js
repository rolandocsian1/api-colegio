const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ========================================
// RUTA RAIZ
// ========================================
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API REST - Sistema de Colegio',
        endpoints: {
            carreras: '/api/carreras',
            cursos: '/api/cursos',
            profesores: '/api/profesores',
            estudiantes: '/api/estudiantes',
            asignaciones: '/api/asignaciones',
            consultas: '/api/consultas'
        }
    });
});

// ========================================
// CARRERAS
// ========================================
app.get('/api/carreras', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM carrera ORDER BY id_carrera');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/carreras/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM carrera WHERE id_carrera = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Carrera no encontrada' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/carreras', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const result = await pool.query(
            'INSERT INTO carrera (nombre, descripcion) VALUES ($1, $2) RETURNING *',
            [nombre, descripcion]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/carreras/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        const result = await pool.query(
            'UPDATE carrera SET nombre = $1, descripcion = $2 WHERE id_carrera = $3 RETURNING *',
            [nombre, descripcion, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Carrera no encontrada' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/carreras/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM carrera WHERE id_carrera = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Carrera no encontrada' });
        res.json({ mensaje: 'Carrera eliminada', carrera: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// CURSOS
// ========================================
app.get('/api/cursos', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT c.*, ca.nombre AS carrera_nombre
            FROM curso c
            LEFT JOIN carrera ca ON c.id_carrera = ca.id_carrera
            ORDER BY c.id_curso
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/cursos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM curso WHERE id_curso = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Curso no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/cursos', async (req, res) => {
    try {
        const { nombre, creditos, id_carrera } = req.body;
        const result = await pool.query(
            'INSERT INTO curso (nombre, creditos, id_carrera) VALUES ($1, $2, $3) RETURNING *',
            [nombre, creditos, id_carrera]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/cursos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, creditos, id_carrera } = req.body;
        const result = await pool.query(
            'UPDATE curso SET nombre = $1, creditos = $2, id_carrera = $3 WHERE id_curso = $4 RETURNING *',
            [nombre, creditos, id_carrera, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Curso no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/cursos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM curso WHERE id_curso = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Curso no encontrado' });
        res.json({ mensaje: 'Curso eliminado', curso: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// PROFESORES
// ========================================
app.get('/api/profesores', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM profesor ORDER BY id_profesor');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/profesores/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM profesor WHERE id_profesor = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/profesores', async (req, res) => {
    try {
        const { nombre, email, especialidad } = req.body;
        const result = await pool.query(
            'INSERT INTO profesor (nombre, email, especialidad) VALUES ($1, $2, $3) RETURNING *',
            [nombre, email, especialidad]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/profesores/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, especialidad } = req.body;
        const result = await pool.query(
            'UPDATE profesor SET nombre = $1, email = $2, especialidad = $3 WHERE id_profesor = $4 RETURNING *',
            [nombre, email, especialidad, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/profesores/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM profesor WHERE id_profesor = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Profesor no encontrado' });
        res.json({ mensaje: 'Profesor eliminado', profesor: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// ESTUDIANTES
// ========================================
app.get('/api/estudiantes', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT e.*, c.nombre AS carrera_nombre
            FROM estudiante e
            LEFT JOIN carrera c ON e.id_carrera = c.id_carrera
            ORDER BY e.id_estudiante
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/estudiantes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM estudiante WHERE id_estudiante = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/estudiantes', async (req, res) => {
    try {
        const { nombre, email, id_carrera } = req.body;
        const result = await pool.query(
            'INSERT INTO estudiante (nombre, email, id_carrera) VALUES ($1, $2, $3) RETURNING *',
            [nombre, email, id_carrera]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/estudiantes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, id_carrera } = req.body;
        const result = await pool.query(
            'UPDATE estudiante SET nombre = $1, email = $2, id_carrera = $3 WHERE id_estudiante = $4 RETURNING *',
            [nombre, email, id_carrera, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/estudiantes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM estudiante WHERE id_estudiante = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Estudiante no encontrado' });
        res.json({ mensaje: 'Estudiante eliminado', estudiante: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// ASIGNACIONES
// ========================================
app.get('/api/asignaciones', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT a.id_asignacion,
                   e.nombre AS estudiante,
                   cu.nombre AS curso,
                   p.nombre AS profesor,
                   a.semestre,
                   a.nota
            FROM asignacion a
            JOIN estudiante e ON a.id_estudiante = e.id_estudiante
            JOIN curso cu ON a.id_curso = cu.id_curso
            JOIN profesor p ON a.id_profesor = p.id_profesor
            ORDER BY a.id_asignacion
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/asignaciones', async (req, res) => {
    try {
        const { id_estudiante, id_curso, id_profesor, semestre, nota } = req.body;
        const result = await pool.query(
            'INSERT INTO asignacion (id_estudiante, id_curso, id_profesor, semestre, nota) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [id_estudiante, id_curso, id_profesor, semestre, nota]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/asignaciones/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { id_estudiante, id_curso, id_profesor, semestre, nota } = req.body;
        const result = await pool.query(
            'UPDATE asignacion SET id_estudiante = $1, id_curso = $2, id_profesor = $3, semestre = $4, nota = $5 WHERE id_asignacion = $6 RETURNING *',
            [id_estudiante, id_curso, id_profesor, semestre, nota, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Asignacion no encontrada' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/asignaciones/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM asignacion WHERE id_asignacion = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Asignacion no encontrada' });
        res.json({ mensaje: 'Asignacion eliminada', asignacion: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// CONSULTAS ESPECIALES
// ========================================
app.get('/api/consultas/promedios-curso', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT cu.nombre AS curso, ROUND(AVG(a.nota), 2) AS promedio
            FROM asignacion a
            JOIN curso cu ON a.id_curso = cu.id_curso
            GROUP BY cu.nombre
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/consultas/estudiantes-por-carrera', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT c.nombre AS carrera, COUNT(e.id_estudiante) AS total_estudiantes
            FROM carrera c
            LEFT JOIN estudiante e ON c.id_carrera = e.id_carrera
            GROUP BY c.nombre
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/consultas/notas-altas', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT e.nombre AS estudiante, cu.nombre AS curso, a.nota
            FROM asignacion a
            JOIN estudiante e ON a.id_estudiante = e.id_estudiante
            JOIN curso cu ON a.id_curso = cu.id_curso
            WHERE a.nota > 85
            ORDER BY a.nota DESC
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ========================================
// INICIAR SERVIDOR
// ========================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`API corriendo en http://0.0.0.0:${PORT}`);
});
