const { pool } = require('../config/database');

class Subject {
    // Crear nueva asignatura
    static async create(subjectData) {
        const { name, description } = subjectData;
        
        try {
            const [result] = await pool.execute(
                'INSERT INTO subjects (name, description) VALUES (?, ?)',
                [name, description]
            );
            
            return { id: result.insertId, name, description };
        } catch (error) {
            throw error;
        }
    }

    // Obtener todas las asignaturas
    static async getAll() {
        try {
            const [rows] = await pool.execute('SELECT * FROM subjects');
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Actualizar asignatura
    static async update(id, subjectData) {
        const { name, description } = subjectData;
        
        try {
            await pool.execute(
                'UPDATE subjects SET name = ?, description = ? WHERE id = ?',
                [name, description, id]
            );
            return await this.findById(id);
        } catch (error) {
            throw error;
        }
    }

    // Buscar asignatura por ID
    static async findById(id) {
        try {
            const [rows] = await pool.execute('SELECT * FROM subjects WHERE id = ?', [id]);
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    }

    // Eliminar asignatura
    static async delete(id) {
        try {
            await pool.execute('DELETE FROM subjects WHERE id = ?', [id]);
            return true;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Subject;
