const { version } = require('../package.json');

const DEFAULT_HOLIDAYS_URL = 'https://date.nager.at/api/v3/NextPublicHolidays/KZ';

function showInfo(req, res) {
    res.json({
        name: 'StudyFlow',
        description: 'A study planner for AITU students',
        version,
        team: ['Byerdikhajy Yesyentai', 'Bekarys Kuvandyk', 'Estai Beisenbay'],
        group: 'IT-2511'
    });
}

async function showHolidays(req, res) {
    try {
        const response = await fetch(process.env.HOLIDAYS_URL || DEFAULT_HOLIDAYS_URL, {
            signal: AbortSignal.timeout(5000)
        });
        if (!response.ok) {
            throw new Error(`status ${response.status}`);
        }

        const data = await response.json();
        const holidays = data.slice(0, 5).map((holiday) => ({
            date: holiday.date,
            name: holiday.name,
            localName: holiday.localName
        }));
        res.json({ source: 'Nager.Date', country: 'Kazakhstan', holidays });
    } catch (err) {
        console.error(`External API error: ${err.message}`);
        res.status(502).json({ error: 'External API is unavailable' });
    }
}

module.exports = { showInfo, showHolidays };
