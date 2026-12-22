const MAX_ID = 2147483647;
const STATUSES = ['not started', 'in progress', 'done'];

function isValidId(value) {
    const number = Number(value);
    return /^\d+$/.test(value) && number > 0 && number <= MAX_ID;
}

function isValidDate(value) {
    if (typeof value !== 'string' || !/^2\d{3}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function findAssignmentError({ title, deadline, status, course_id }) {
    const missing = [];
    if (title === undefined || title === '') {
        missing.push('title');
    }
    if (deadline === undefined || deadline === '') {
        missing.push('deadline');
    }
    if (status === undefined || status === '') {
        missing.push('status');
    }
    if (course_id === undefined || course_id === '') {
        missing.push('course_id');
    }
    if (missing.length > 0) {
        return `Missing fields: ${missing.join(', ')}`;
    }

    if (typeof title !== 'string' || title.trim() === '') {
        return 'title must be a non-empty text';
    }
    if (!isValidDate(deadline)) {
        return 'deadline must be a real date in the format YYYY-MM-DD';
    }
    if (!STATUSES.includes(status)) {
        return `status must be one of: ${STATUSES.join(', ')}`;
    }
    if (!Number.isInteger(course_id) || !isValidId(String(course_id))) {
        return 'course_id must be a positive whole number';
    }
    return null;
}

module.exports = { isValidId, findAssignmentError };
