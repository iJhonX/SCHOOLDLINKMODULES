const bcrypt = require('bcryptjs');
const { pool } = require('../config/database');

class User {
    // Agregar relación con materias
    static async assignSubject(userId, subjectId) {
        try {
            await pool.execute(
                'UPDATE users SET subject_id = ? WHERE id = ?',
                [subjectId, userId]
            );
            return true;
        } catch (error) {
            throw error;
        }
    }
    static async create(userData) {
        const { username, email, password, fullName, role } = userData;
        
        try {
            // Hashear contraseña
            const hashedPassword = await bcrypt.hash(password, 10);
            
            const [result] = await pool.execute(
                'INSERT INTO users (username, email, password, full_name, role) VALUES (?, ?, ?, ?, ?)',
                [username, email, hashedPassword, fullName, role || 'student']
            );
            
            return { id: result.insertId, username, email, fullName, role: role || 'student' };
        } catch (error) {
            throw error;
        }
    }

    // Buscar usuario por username o email
    static async findByUsernameOrEmail(identifier) {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM users WHERE username = ? OR email = ?',
                [identifier, identifier]
            );
            
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    }

    // Buscar usuario por ID
    static async findById(id) {
        try {
            const [rows] = await pool.execute(
                'SELECT id, username, email, full_name, role, created_at FROM users WHERE id = ?',
                [id]
            );
            
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    }

    // Verificar contraseña
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Obtener todos los usuarios (para administración)
    static async getAll() {
        try {
            const [rows] = await pool.execute(
                'SELECT id, username, email, full_name, role, created_at FROM users ORDER BY created_at DESC'
            );
            
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Actualizar usuario
    static async update(id, userData) {
        const { username, email, fullName, role } = userData;
        
        try {
            await pool.execute(
                'UPDATE users SET username = ?, email = ?, full_name = ?, role = ? WHERE id = ?',
                [username, email, fullName, role, id]
            );
            
            return await this.findById(id);
        } catch (error) {
            throw error;
        }
    }

    // Eliminar usuario
    static async delete(id) {
        try {
            await pool.execute('DELETE FROM users WHERE id = ?', [id]);
            return true;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = User;
