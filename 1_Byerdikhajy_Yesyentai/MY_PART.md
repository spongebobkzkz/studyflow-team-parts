# Byerdikhajy Yesyentai — Database, app setup, API routes, API errors

## My files

| File | What it does |
|---|---|
| `db/schema.sql` | Creates the two tables and adds three courses |
| `db/index.js` | Makes one connection pool and runs `schema.sql` |
| `app.js` | Loads `.env`, connects middleware and routes, starts the server |
| `routes/apiRoutes.js` | Says which URL and method goes to which function |
| `middleware/apiErrors.js` | JSON 404 and JSON errors for `/api` |

## How the server starts

1. `require('dotenv').config()` reads `.env` and puts the values into `process.env`. It is first, because `db/index.js` needs `DATABASE_URL`.
2. `createTables()` runs `schema.sql`. `await` waits until the database answers.
3. If it works, `app.listen()` starts the server. If not, the program prints the reason and stops.

## The tables

- `SERIAL PRIMARY KEY`: PostgreSQL gives every row its own number.
- `course_id INTEGER NOT NULL REFERENCES courses(id)`: the **foreign key**. An assignment cannot have a course that does not exist.
- `CHECK (...)`: the database accepts only the three allowed statuses.
- `CREATE TABLE IF NOT EXISTS`: safe to run at every start, old data stays.
- `ON CONFLICT (name) DO NOTHING`: the example courses are not added twice.

## The date line in db/index.js

`types.setTypeParser(types.builtins.DATE, (value) => value)` keeps a date as the text `2027-01-10`. Without it, `pg` makes a JavaScript Date in our time zone, and in JSON the deadline can move one day back.

## Order in app.js

`/api` routes → `apiNotFound` → `apiErrorHandler` → HTML 404. An unknown `/api/...` address stops at `apiNotFound` and gets JSON. Any other unknown address goes on to the HTML page.

An error handler has **four** parameters `(err, req, res, next)`. This is how Express knows it is for errors, for example broken JSON in the body.

## Demo

1. Start the server and show `Database is ready`.
2. Show the tables in pgAdmin and the ER diagram.
3. Open `/api/abc` (JSON 404) and `/abc` (HTML 404).

## Questions the teacher may ask

- **What is a primary key?** A unique value that identifies one row.
- **What is a foreign key?** A field that points to the primary key of another table.
- **What relationship do your tables have?** One-to-many: one course has many assignments.
- **What is a connection pool?** A few open connections that are reused, so we do not open a new one for every request.
- **Why `.env`?** The password must not be in the code or in the zip.
- **What does `express.json()` do?** Reads a JSON body and puts it into `req.body`.
- **What is REST?** A style of API where the URL names the data and the method (GET, POST, PUT, DELETE) says what to do.
