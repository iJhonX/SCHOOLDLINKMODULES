const express = require('express');
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise'); // Use mysql2 for promise support
const router = express.Router();
require('dotenv').config(); // Load environment variables

// MySQL connection
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'schooldlink'
};

// Registration endpoint
router.post('/register', async (req, res) => {
  const { username, email, fullName, password, userType } = req.body;

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert user into the database
  const sql = 'INSERT INTO users (username, email, fullName, password, userType) VALUES (?, ?, ?, ?, ?)';
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute(sql, [username, email, fullName, hashedPassword, userType]);
    await connection.end();
    res.status(201).json({ success: true, message: 'User registered successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Error registering user.' });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // Query to find the user
  const sql = 'SELECT * FROM users WHERE username = ?';
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(sql, [username]);
    
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos.' });
    }

    const user = rows[0];

    // Compare the password
    const match = await bcrypt.compare(password, user.password);
    await connection.end();

    if (!match) {
      return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos.' });
    }

    res.status(200).json({ success: true, message: 'Login exitoso.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Error al iniciar sesión.' });
  }
});

module.exports = router;
