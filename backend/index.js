import express from 'express';
import pool from './db.js'; // Importing your database connection

const app = express();
app.use(express.json());

// Route to test database connection
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT current_database();');
    res.json({
      message: 'Connected to PostgreSQL',
      database: result.rows[0].current_database
    });
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(5000, () => {
  console.log('🚀 Server running on port 5000');
});
