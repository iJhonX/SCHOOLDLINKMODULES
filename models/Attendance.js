const { pool } = require('../config/database');

class Attendance {
    // Registrar asistencia
    static async recordAttendance(attendanceData) {
        const { studentId, subjectId, date, status } = attendanceData;
        
        try {
            const [result] = await pool.execute(
                'INSERT INTO attendance (student_id, subject_id, date, status) VALUES (?, ?, ?, ?)',
                [studentId, subjectId, date, status]
            );
            
            return { id: result.insertId, studentId, subjectId, date, status };
        } catch (error) {
            throw error;
        }
    }

    // Obtener asistencia por estudiante
    static async getByStudentId(studentId) {
        try {
            const [rows] = await pool.execute('SELECT * FROM attendance WHERE student_id = ?', [studentId]);
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Obtener todas las asistencias
    static async getAll() {
        try {
            const [rows] = await pool.execute('SELECT * FROM attendance');
            return rows;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Attendance;
