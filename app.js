import dotenv from "dotenv";
import express from "express";
import router from "./src/routes/crud.routes.js";
import uploadRouter from "./src/routes/upload.routes.js";
import zodRouter from "./src/routes/zod.routes.js"; // add zod

import { connection } from "./src/postgres/postgres.js"; // Emp crud

import cors from "cors";

dotenv.config();

const app = express();

const API_BASE = process.env.API_BASE || "https://jsonplaceholder.typicode.com";

app.use(express.json());
app.use(cors());
app.use("/", router);

// Use the upload router with a base path (important)
app.use("/api", uploadRouter);

// Zod
app.use("/zod", zodRouter); // add zod

const PORT = process.env.PORT || 9000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

connection();
