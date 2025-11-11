# Node.js CRUD API with File Upload & Zod Validation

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

## install dependencies

npm init -y
npm install express axios dotenv multer zod http-status-codes
npm install --save-dev nodemon

## CRUD Operations

GET      -->   http://localhost:8000/get-posts   
POST     -->   http://localhost:8000/create-post   
PUT      -->   http://localhost:8000/update-post/:id   
DELETE   -->   http://localhost:8000/delete-post/:id

## FILE UPLOAD

POST    -->   http://localhost:8000/api/upload-file   
POST    -->   http://localhost:8000/api/multi-files-upload

## Zod Validation

POST    -->  http://localhost:8000/zod/register

## Dependencies

express --> Web framework
axios   --> API calls
dotenv  --> Environment config
multer  --> File uploads
zod     --> Validation
http-status--> HTTP status handling
nodemon --> Auto restart server in development

##

Author: Noman
Date: November 2025
Version: 1.0.0





Add Postgres DB 
create a folder
1- userController
2- model --> userSchema
3- postgres --> postgres.js

npm install pg sequelize
import userSchema from "model/userSchema";
userScheama file

// Trial For sequelize cli
npm install --save-dev sequelize-cli
npx sequelize-cli init 
npx sequelize-cli model:generate --name User --attributes firstName:string,lastName:string,email:string

