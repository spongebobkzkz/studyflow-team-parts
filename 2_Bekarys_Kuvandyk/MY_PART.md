# Bekarys Kuvandyk — Courses, project info, external API, pages

## My files

| File | What it does |
|---|---|
| `controllers/courseController.js` | `GET /api/courses`: all courses from the database |
| `controllers/infoController.js` | `GET /api/info` and `GET /api/external` |
| `views/index.html`, `views/about.html` | New text and links to the API |

## showHolidays, step by step

1. `fetch(...)` asks Nager.Date for the next public holidays in Kazakhstan. `await` waits for the answer without blocking the server.
2. `AbortSignal.timeout(5000)` stops waiting after 5 seconds.
3. `if (!response.ok) throw ...`: `fetch` does not fail on status 404 or 500, so we check it ourselves.
4. `data.slice(0, 5)` takes five holidays, and `.map(...)` keeps only `date`, `name` and `localName`.
5. If anything fails, `catch` returns **status 502** and `{ "error": "External API is unavailable" }`.

## getAll in courseController

`pool.query('SELECT ... ORDER BY id')` returns an object. The rows are in `result.rows`. If the database fails, `catch` returns status 500.

## Demo

1. Open `/api/courses`, `/api/info` and `/api/external`.
2. Show 502: write `HOLIDAYS_URL=http://localhost:1` in `.env`, restart the server, open `/api/external`. Then put the old address back.

## Questions the teacher may ask

- **What is an API?** A way for programs to exchange data. Ours returns JSON, not HTML pages.
- **Why 502 and not 500?** 502 means another server that we depend on failed. 500 means our own server or database failed.
- **What do `async` and `await` do?** They let us write asynchronous code step by step. While we wait, Node.js can answer other requests.
- **What is JSON?** A text format for data with keys and values.
- **Why not call the external API from the browser?** Our server can choose the fields and handle errors in one place.
- **Where does the version come from?** From `package.json`.
