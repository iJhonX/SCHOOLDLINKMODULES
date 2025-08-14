const express = require('express');
const Attendance = require('../models/Attendance');

const router = express.Router();

// Ruta para registrar asistencia
router.post('/', async (req, res) => {
    try {
        const attendanceData = req.body;
        const newAttendance = await Attendance.recordAttendance(attendanceData);
        res.status(201).json({
            success: true,
            message: 'Asistencia registrada exitosamente',
            data: newAttendance
        });
    } catch (error) {
        console.error('Error al registrar asistencia:', error);
        res.status(500).json({
            success: false,
            message: 'Error al registrar asistencia',
            error: error.message
        });
    }
});

// Ruta para obtener asistencia por estudiante
router.get('/student/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        const attendanceRecords = await Attendance.getByStudentId(studentId);
        res.json({
            success: true,
            data: attendanceRecords
        });
    } catch (error) {
        console.error('Error al obtener asistencia:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener asistencia',
            error: error.message
        });
    }
});

// Ruta para obtener todas las asistencias
router.get('/', async (req, res) => {
    try {
        const attendanceRecords = await Attendance.getAll();
        res.json({
            success: true,
            data: attendanceRecords
        });
    } catch (error) {
        console.error('Error al obtener asistencias:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener asistencias',
            error: error.message
        });
    }
});

module.exports = router;
