function apiNotFound(req, res) {
    res.status(404).json({ error: 'API route not found' });
}

function apiErrorHandler(err, req, res, next) {
    if (err.type === 'entity.parse.failed') {
        res.status(400).json({ error: 'Invalid JSON' });
        return;
    }

    const status = err.status || 500;
    if (status === 500) {
        console.error(err);
    }
    res.status(status).json({ error: status === 500 ? 'Server error' : 'Bad request' });
}

module.exports = { apiNotFound, apiErrorHandler };
