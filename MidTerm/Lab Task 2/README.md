# Course Registration REST API

A NestJS REST API for **Students**, **Courses**, and **Enrollments**, backed by PostgreSQL through TypeORM. An enrollment links one student to one course in a semester.

## Requirements

- Node.js 18+
- PostgreSQL 14 or newer

## Setup

1. Create a PostgreSQL database named `course_registration` (or choose another name in `.env`).
2. Copy `.env.example` to `.env` and set your PostgreSQL credentials.
3. Install dependencies and run the migration:

   ```sh
   npm install
   npm run migration:run
   npm run start:dev
   ```

The API listens at `http://localhost:3000/api` by default. TypeORM schema synchronization is disabled; the migration creates `students`, `courses`, and `enrollments`.

After the migration succeeds, confirm the tables in `psql` with `\\dt`. You should see `students`, `courses`, `enrollments`, and TypeORM's `migrations` table.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/students` | Create student |
| GET | `/api/students` | List students |
| POST | `/api/courses` | Create course |
| GET | `/api/courses` | List courses |
| POST | `/api/enrollments` | Enroll a student in a course |
| GET | `/api/enrollments` | List enrollments with student and course |

All POST bodies require the fields in their DTOs. Validation errors return HTTP 400. For example, a student requires `firstName`, `lastName`, and `email`; course credits must be an integer from 1 to 6. Enrollment IDs must point to existing records (otherwise HTTP 404).

## Postman

Import [`postman/Course Registration API.postman_collection.json`](postman/Course%20Registration%20API.postman_collection.json) into Postman. Run create student, then create course, then enrollment; each has a matching GET request. The collection includes requests with an empty required field that should return HTTP 400. Replace enrollment IDs if the created records do not receive IDs 1 and 1.

## Migration commands

```sh
npm run migration:show
npm run migration:run
npm run migration:revert
```
