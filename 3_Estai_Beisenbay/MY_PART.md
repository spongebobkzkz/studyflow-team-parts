# Estai Beisenbay — Assignments CRUD, validation, Postman

## My files

| File | What it does |
|---|---|
| `controllers/assignmentController.js` | Five functions: `getAll`, `getOne`, `create`, `update`, `remove` |
| `utils/validation.js` | Checks the id and the JSON body |
| `postman_collection.json` | 23 requests with tests |

## CRUD

| Letter | Method | SQL | Success |
|---|---|---|---|
| Create | POST | `INSERT` | 201 |
| Read | GET | `SELECT` | 200 |
| Update | PUT | `UPDATE` | 200 |
| Delete | DELETE | `DELETE` | 200 |

## How update works

1. Check the id. Wrong id → **400** `Invalid id`.
2. `findAssignmentError(...)` checks the body. A problem → **400** with the reason.
3. `UPDATE ... WHERE id = $5 RETURNING *` changes the row and returns it.
4. No rows returned → there is no such assignment → **404**.
5. If the database fails → `catch` → **500**.

## Important details

- **JOIN**: `JOIN courses ON courses.id = assignments.course_id` adds the course name to every assignment.
- **`$1`, `$2`**: the values are sent separately from the SQL, so user text can never become a command. This protects from **SQL injection**.
- **Error code `23503`**: PostgreSQL says that the course does not exist. We return 400, because the client sent a wrong `course_id`.
- **`{ status: 'not started', ...req.body }`**: the default status is used only if the client did not send one.
- **`isValidDate`**: checks the format and that the date is real, so `2027-02-31` is refused.

## Demo

Run the Postman collection: first the CRUD folder from top to bottom, then the error cases.

## Questions the teacher may ask

- **What is SQL injection?** An attack where user text changes the SQL command. Parameterized queries prevent it.
- **What is the difference between 400 and 404?** 400: the request is wrong. 404: the request is correct, but there is no such record.
- **Why 201 for POST?** It means a new record was created.
- **PUT or PATCH?** PUT replaces the whole record, so all fields are required. PATCH changes only some fields.
- **What does `RETURNING *` do?** Returns the changed row, so we do not need another SELECT.
- **What does JOIN do?** Combines rows of two tables using related fields.
- **Why `try...catch`?** So a database error gives status 500 and the server continues to work.
