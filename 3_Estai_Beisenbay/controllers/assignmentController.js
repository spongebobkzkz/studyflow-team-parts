const { pool } = require('../db');
const { isValidId, findAssignmentError } = require('../utils/validation');

const FOREIGN_KEY_ERROR = '23503';

const SELECT_WITH_COURSE = `
    SELECT assignments.id, assignments.title, assignments.deadline, assignments.status,
           assignments.course_id, courses.name AS course_name
    FROM assignments
    JOIN courses ON courses.id = assignments.course_id`;

function sendDatabaseError(res, err) {
    if (err.code === FOREIGN_KEY_ERROR) {
        res.status(400).json({ error: 'Course with this course_id does not exist' });
        return;
    }
    console.error(`Database error: ${err.message || err.code}`);
    res.status(500).json({ error: 'Database error' });
}

async function getAll(req, res) {
    try {
        const result = await pool.query(`${SELECT_WITH_COURSE} ORDER BY assignments.id`);
        res.json(result.rows);
    } catch (err) {
        sendDatabaseError(res, err);
    }
}

async function getOne(req, res) {
    const { id } = req.params;
    if (!isValidId(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
    }

    try {
        const result = await pool.query(`${SELECT_WITH_COURSE} WHERE assignments.id = $1`, [id]);
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Assignment not found' });
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
}

async function create(req, res) {
    const assignment = { status: 'not started', ...req.body };
    const error = findAssignmentError(assignment);
    if (error) {
        res.status(400).json({ error });
        return;
    }

    const { title, deadline, status, course_id } = assignment;
    try {
        const result = await pool.query(
            'INSERT INTO assignments (title, deadline, status, course_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [title.trim(), deadline, status, course_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
}

async function update(req, res) {
    const { id } = req.params;
    if (!isValidId(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
    }

    const assignment = req.body || {};
    const error = findAssignmentError(assignment);
    if (error) {
        res.status(400).json({ error });
        return;
    }

    const { title, deadline, status, course_id } = assignment;
    try {
        const result = await pool.query(
            'UPDATE assignments SET title = $1, deadline = $2, status = $3, course_id = $4 WHERE id = $5 RETURNING *',
            [title.trim(), deadline, status, course_id, id]
        );
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Assignment not found' });
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
}

async function remove(req, res) {
    const { id } = req.params;
    if (!isValidId(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
    }

    try {
        const result = await pool.query('DELETE FROM assignments WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Assignment not found' });
            return;
        }
        res.json({ message: 'Assignment deleted', assignment: result.rows[0] });
    } catch (err) {
        sendDatabaseError(res, err);
    }
}

module.exports = { getAll, getOne, create, update, remove };
