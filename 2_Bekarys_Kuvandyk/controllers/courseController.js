const { pool } = require('../db');

async function getAll(req, res) {
    try {
        const result = await pool.query('SELECT id, name, credits FROM courses ORDER BY id');
        res.json(result.rows);
    } catch (err) {
        console.error(`Database error: ${err.message || err.code}`);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = { getAll };
