## Node.js CRUD API with File Upload & Zod Validation

A complete **Node.js + Express** project implementing CRUD operations, file uploads, and request validation using **Zod**.  
This project follows modern best practices with ES6 modules, async/await error handling, and modular architecture.

---

## Key Features

✅ ES6 Modules with import/export  
✅ RESTful API design with Express  
✅ Async/await error handling  
✅ Middleware pattern for validation  
✅ File upload with `multer` configuration  
✅ Environment variable setup via `dotenv`  
✅ Data validation using `Zod`  
✅ Comprehensive error responses

---

## Tech Stack

- **Node.js**     —-> JavaScript runtime
- **Express.js**  —-> Web framework
- **Axios**       —-> HTTP client for API calls
- **Multer**      —-> File upload middleware
- **Zod**         —-> Schema-based validation
- **dotenv**      —-> Environment variable configuration
- **Nodemon**     —-> Development server auto-restart
- **pg**          —-> PostgreSQL client
- **pg-hstore**   —-> PostgreSQL hstore support
- **sequelize**   —-> ORM for Node.js

## Install Dependencies

```bash
npm init -y
npm install express axios dotenv multer zod http-status-codes pg pg-hstore sequelize body-parser cors
npm install --save-dev nodemon sequelize-cli
```

## CRUD Operations (Base path: `/api`)

*   **GET** all posts: `GET /api/get-posts`
*   **CREATE** a post: `POST /api/create-post`
*   **UPDATE** a post: `PUT /api/update-post/:id`
*   **DELETE** a post: `DELETE /api/delete-post/:id`

## User Routes (Base path: `/users`)

*   **CREATE** user: `POST /users/post`
*   **GET** all users: `GET /users/getAll`
*   **GET** user by ID: `GET /users/:id`
*   **UPDATE** user: `PUT /users/:id`
*   **DELETE** user: `DELETE /users/:id`

## File Upload

**From `crud.routes.js` (Base path: `/api`)**
*   **POST** single file upload: `POST /api/upload`
*   **POST** multiple files upload: `POST /api/multi-files-upload`

**From `upload.routes.js` (Base path: `/upload`)**
*   **POST** single file upload: `POST /upload/upload`
*   **POST** multiple files upload: `POST /upload/multi-files-upload`

## Zod Validation (Base path: `/zod`)

*   **POST** user registration with validation: `POST /zod/register`

## Dependencies

- `express` --> Web framework
- `axios`   --> API calls
- `dotenv`  --> Environment config
- `multer`  --> File uploads
- `zod`     --> Validation
- `http-status-codes`--> HTTP status handling
- `pg` --> PostgreSQL client
- `pg-hstore` --> PostgreSQL hstore support
- `sequelize` --> ORM for Node.js
- `body-parser` --> Parse incoming request bodies
- `cors` --> Enable CORS
- `nodemon` --> Auto restart server in development
- `sequelize-cli` --> Sequelize CLI for development


## Project Structure

1.  `src/controller`
2.  `src/model` --> `userSchema`
3.  `src/postgres` --> `postgres.js`
4.  `src/routes` --> `crud.routes.js`, `upload.routes.js`, `userRoutes.js`, `zod.routes.js`
5.  `.env`
6.  `.gitignore`
7.  `app.js`
```

## Author: Noman jawaid
Date: November 2025
Version: 1.0.0