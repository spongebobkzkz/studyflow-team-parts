require('dotenv').config({ quiet: true });

const express = require('express');
const path = require('path');
const { createTables } = require('./db');
const logger = require('./middleware/logger');
const { apiNotFound, apiErrorHandler } = require('./middleware/apiErrors');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const searchRoutes = require('./routes/searchRoutes');
const apiRoutes = require('./routes/apiRoutes');
const pageController = require('./controllers/pageController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(pageRoutes);
app.use(contactRoutes);
app.use(searchRoutes);

app.use('/api', apiRoutes);
app.use('/api', apiNotFound);
app.use('/api', apiErrorHandler);

app.use(pageController.showNotFound);

async function start() {
    try {
        await createTables();
        console.log('Database is ready');
    } catch (err) {
        console.error(`Could not connect to the database: ${err.message || err.code}`);
        console.error('Check DATABASE_URL in the .env file');
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`StudyFlow server is running on http://localhost:${PORT}`);
    });
}

start();
