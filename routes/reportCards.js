const express = require('express');
const ReportCard = require('../models/ReportCard');

const router = express.Router();

// Ruta para generar un boletín académico
router.post('/', async (req, res) => {
    try {
        const { studentId } = req.body; // Obtener el ID del estudiante
        const reportCard = await ReportCard.generate(studentId);
        res.status(201).json({
            success: true,
            message: 'Boletín generado exitosamente',
            data: reportCard
        });
    } catch (error) {
        console.error('Error al generar boletín:', error);
        res.status(500).json({
            success: false,
            message: 'Error al generar boletín',
            error: error.message
        });
    }
});

// Ruta para obtener todos los boletines
router.get('/', async (req, res) => {
    try {
        // Lógica para obtener todos los boletines (si es necesario)
        res.json({
            success: true,
            message: 'Funcionalidad de consulta de boletines aún no implementada.'
        });
    } catch (error) {
        console.error('Error al obtener boletines:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener boletines',
            error: error.message
        });
    }
});

module.exports = router;
