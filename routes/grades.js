const express = require('express');
const Grade = require('../models/Grade');

const router = express.Router();

// Ruta para crear una nueva calificación
router.post('/', async (req, res) => {
    try {
        const gradeData = req.body;
        const newGrade = await Grade.create(gradeData);
        res.status(201).json({
            success: true,
            message: 'Calificación creada exitosamente',
            data: newGrade
        });
    } catch (error) {
        console.error('Error al crear calificación:', error);
        res.status(500).json({
            success: false,
            message: 'Error al crear calificación',
            error: error.message
        });
    }
});

// Ruta para obtener calificaciones por estudiante
router.get('/student/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        const grades = await Grade.getByStudentId(studentId);
        res.json({
            success: true,
            data: grades
        });
    } catch (error) {
        console.error('Error al obtener calificaciones:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener calificaciones',
            error: error.message
        });
    }
});

// Ruta para obtener todas las calificaciones
router.get('/', async (req, res) => {
    try {
        const grades = await Grade.getAll();
        res.json({
            success: true,
            data: grades
        });
    } catch (error) {
        console.error('Error al obtener calificaciones:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener calificaciones',
            error: error.message
        });
    }
});

module.exports = router;
