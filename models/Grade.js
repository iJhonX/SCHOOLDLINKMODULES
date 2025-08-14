const { pool } = require('../config/database');

class Grade {
    // Crear nueva calificación
    static async create(gradeData) {
        const { studentId, subjectId, grade } = gradeData;
        
        try {
            const [result] = await pool.execute(
                'INSERT INTO grades (student_id, subject_id, grade) VALUES (?, ?, ?)',
                [studentId, subjectId, grade]
            );
            
            return { id: result.insertId, studentId, subjectId, grade };
        } catch (error) {
            throw error;
        }
    }

    // Obtener calificaciones por estudiante
    static async getByStudentId(studentId) {
        try {
            const [rows] = await pool.execute('SELECT * FROM grades WHERE student_id = ?', [studentId]);
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Obtener todas las calificaciones
    static async getAll() {
        try {
            const [rows] = await pool.execute('SELECT * FROM grades');
            return rows;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Grade;
