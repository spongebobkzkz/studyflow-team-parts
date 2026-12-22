# StudyFlow

**StudyFlow** is a study planner for AITU students. It keeps courses and assignment deadlines in one place, so nothing gets lost between the LMS, chats and notes.

This is **Assignment 3** of our Web Technologies 2 final project. The Express.js server from Assignment 2 now has a **PostgreSQL** database and a **JSON API**. All pages, routes and middleware from Assignment 2 still work.

## Team

| Full name | Group | Contribution in Assignment 3 |
|---|---|---|
| Byerdikhajy Yesyentai | IT-2511 | `app.js`, `db/index.js`, `db/schema.sql`, `docs/er-diagram.png`, `routes/apiRoutes.js`, `middleware/apiErrors.js`, `.env.example`, `README.md` |
| Bekarys Kuvandyk | IT-2511 | `controllers/courseController.js`, `controllers/infoController.js` (project info and external API), changes in `views/index.html` and `views/about.html` |
| Estai Beisenbay | IT-2511 | `controllers/assignmentController.js` (all CRUD functions), `utils/validation.js`, `postman_collection.json` |

## Database setup

Requirements: [Node.js](https://nodejs.org/) 18 or newer and [PostgreSQL](https://www.postgresql.org/) (tested with Node.js v24.16.0 and PostgreSQL 18).

1. Open a terminal in the `studyflow` folder and install the packages:
   ```
   npm install
   ```
2. Create an empty database named `studyflow`. In pgAdmin: right-click **Databases** → **Create** → **Database**. Or run this SQL:
   ```sql
   CREATE DATABASE studyflow;
   ```
3. Copy `.env.example` to a new file named `.env` and write your own PostgreSQL password instead of `your_password`:
   ```
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/studyflow
   ```
   If the password has special characters such as `@`, `#` or `/`, they must be URL-encoded (`@` is `%40`, `#` is `%23`, `/` is `%2F`).
4. Start the server:
   ```
   npm start
   ```
5. Open <http://localhost:3000>.

The tables are created automatically when the server starts: `db/index.js` runs `db/schema.sql`. It also adds three example courses if they do not exist.

| Variable in `.env` | Meaning |
|---|---|
| `PORT` | Server port, 3000 by default |
| `DATABASE_URL` | PostgreSQL connection string |
| `HOLIDAYS_URL` | Address of the external API |

## Tables and ER diagram

![ER diagram](docs/er-diagram.png)

**courses**

| Field | Type | Notes |
|---|---|---|
| `id` | SERIAL | primary key |
| `name` | TEXT | required, unique |
| `credits` | INTEGER | required, more than 0 |

**assignments**

| Field | Type | Notes |
|---|---|---|
| `id` | SERIAL | primary key |
| `title` | TEXT | required |
| `deadline` | DATE | required |
| `status` | TEXT | `not started`, `in progress` or `done` |
| `course_id` | INTEGER | required, foreign key to `courses(id)` |

The relationship is **one-to-many**: one course can have many assignments, and each assignment belongs to one course.

## API routes

| Method | Route | Description | Status codes |
|---|---|---|---|
| GET | `/api/assignments` | All assignments sorted by id, with the course name (JOIN) | 200, 500 |
| GET | `/api/assignments/:id` | One assignment | 200, 400, 404, 500 |
| POST | `/api/assignments` | Create an assignment | 201, 400, 500 |
| PUT | `/api/assignments/:id` | Update an assignment (all four fields are required) | 200, 400, 404, 500 |
| DELETE | `/api/assignments/:id` | Delete an assignment | 200, 400, 404, 500 |
| GET | `/api/courses` | All courses | 200, 500 |
| GET | `/api/info` | Project name, team and version | 200 |
| GET | `/api/external` | Next five public holidays in Kazakhstan | 200, 502 |

JSON body for POST and PUT:

```json
{
  "title": "Assignment 3: API and PostgreSQL",
  "deadline": "2027-01-10",
  "status": "in progress",
  "course_id": 1
}
```

In POST, `status` is optional and is `not started` by default.

All API errors have the form `{ "error": "..." }`. Unknown `/api/...` routes return a JSON 404, and other unknown routes return the HTML 404 page.

All SQL queries with user input are parameterized (`$1`, `$2`).

## Pages from Assignment 2

| Method | URL | What it does |
|---|---|---|
| GET | `/`, `/about`, `/contact` | HTML pages |
| POST | `/contact` | Validates the form and saves the message to `data/messages.json` |
| GET | `/search?q=express` | Shows the query parameter `q` |
| GET | `/item/:id` | Shows the route parameter `id` |

## External API

`/api/external` uses [Nager.Date](https://date.nager.at), a free public holidays API that needs no key. It fits a study planner because holidays affect deadlines. Only `date`, `name` and `localName` are returned.

If the API is unavailable or does not answer in 5 seconds, our server returns **status 502** with `{ "error": "External API is unavailable" }`. To see this, write a wrong address in `HOLIDAYS_URL` in `.env`, for example `http://localhost:1`, and restart the server.

## Testing with Postman

1. Start the server.
2. In Postman click **Import** and choose `postman_collection.json`.
3. Open the collection and click **Run**.

The collection has 23 requests in three folders: CRUD, other API routes and error cases (invalid id, missing fields, not found and others). Run the CRUD folder from top to bottom, because the first request saves the new id for the next ones.

## Project structure

```
studyflow/
├── controllers/     assignment, course, info, contact, page and search controllers
├── routes/          apiRoutes.js and the page routes
├── middleware/      logger.js, apiErrors.js
├── utils/           validation.js, resultPage.js
├── db/              index.js (connection pool), schema.sql (tables)
├── docs/            er-diagram.png
├── public/          style.css
├── views/           HTML pages
├── data/            messages.json
├── .env.example
├── postman_collection.json
├── app.js
├── package.json
└── README.md
```

## Use of AI tools

We used an AI assistant (Claude by Anthropic) in this assignment. It helped to write the code of the API and the database part, the Postman collection, the ER diagram and this README, and to test the endpoints.
