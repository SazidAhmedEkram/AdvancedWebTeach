# Product Management API - Lab Task 1

## Student details

- **Name:** Sazid Ahmed Ekram
- **Student ID:** 23-53105-3
- **Section:** E
- **Serial Number:** 20

## About this project

A simple NestJS REST API for storing products and employees in a local SQLite database. NestJS controllers receive requests, services handle the database work, and TypeORM saves records in SQLite.

## Requirements

- Node.js 18 or newer
- npm

## Install and run

Open a terminal in this folder and run:

```bash
npm install
cp .env.example .env
npm run start:dev
```

The API runs at `http://localhost:3000`.

To create a production build, run `npm run build`, then `npm run start:prod`.

## Product endpoints

| Method | URL | Action |
| --- | --- | --- |
| POST | `/products` | Create a product |
| GET | `/products` | List all products |
| GET | `/products/:id` | Find one product |
| PATCH | `/products/:id` | Update product fields |
| DELETE | `/products/:id` | Delete a product |

Example product JSON for POST or PATCH:

```json
{
  "name": "Notebook",
  "category": "Stationery",
  "price": 120,
  "quantity": 25
}
```

## Employee endpoints

| Method | URL | Action |
| --- | --- | --- |
| POST | `/employees` | Create an employee |
| GET | `/employees` | List all employees |
| GET | `/employees/:id` | Find one employee |
| PATCH | `/employees/:id` | Update employee fields |
| DELETE | `/employees/:id` | Delete an employee |

