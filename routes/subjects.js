const express = require('express');
const Subject = require('../models/Subject');

const router = express.Router();

router.post('/:subjectId/assign-teacher', async (req, res) => {
    const { teacherId } = req.body; // Obtener el ID del docente
    const subjectId = req.params.subjectId; // Obtener el ID de la asignatura

    try {
        // Lógica para asignar el docente a la materia
        await User.assignSubject(teacherId, subjectId);
        res.json({
            success: true,
            message: 'Docente asignado exitosamente a la materia.'
        });
    } catch (error) {
        console.error('Error al asignar docente:', error);
        res.status(500).json({
            success: false,
            message: 'Error al asignar docente',
            error: error.message
        });
    }
});

// Ruta para crear una nueva asignatura
router.post('/', async (req, res) => {
    try {
        const subjectData = req.body;
        const newSubject = await Subject.create(subjectData);
        res.status(201).json({
            success: true,
            message: 'Asignatura creada exitosamente',
            data: newSubject
        });
    } catch (error) {
        console.error('Error al crear asignatura:', error);
        res.status(500).json({
            success: false,
            message: 'Error al crear asignatura',
            error: error.message
        });
    }
});

// Ruta para obtener todas las asignaturas
router.get('/', async (req, res) => {
    try {
        const subjects = await Subject.getAll();
        res.json({
            success: true,
            data: subjects
        });
    } catch (error) {
        console.error('Error al obtener asignaturas:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener asignaturas',
            error: error.message
        });
    }
});

// Ruta para actualizar una asignatura
router.put('/:id', async (req, res) => {
    try {
        const subjectId = req.params.id;
        const updatedSubject = await Subject.update(subjectId, req.body);
        res.json({
            success: true,
            message: 'Asignatura actualizada exitosamente',
            data: updatedSubject
        });
    } catch (error) {
        console.error('Error al actualizar asignatura:', error);
        res.status(500).json({
            success: false,
            message: 'Error al actualizar asignatura',
            error: error.message
        });
    }
});

// Ruta para eliminar una asignatura
router.delete('/:id', async (req, res) => {
    try {
        const subjectId = req.params.id;
        await Subject.delete(subjectId);
        res.json({
            success: true,
            message: 'Asignatura eliminada exitosamente'
        });
    } catch (error) {
        console.error('Error al eliminar asignatura:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar asignatura',
            error: error.message
        });
    }
});

module.exports = router;
