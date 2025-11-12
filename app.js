import express from "express";
import dotenv from "dotenv";
import userRoutes from "./src/routes/userRoutes.js";
import { connection } from "./src/postgres/postgres.js";
import cors from "cors";
import uploadRoutes from "./src/routes/upload.routes.js";
import zodRoutes from "./src/routes/zod.routes.js";
import crudRoutes from "./src/routes/crud.routes.js";

dotenv.config();
const app = express();
app.use(express.json());
const API_BASE = process.env.API_BASE || "https://jsonplaceholder.typicode.com";

connection();

app.use(cors());
// // Routes
app.use("/users", userRoutes); // Add 
app.use("/zod", zodRoutes);  // Add zod
app.use("/api", crudRoutes); // Add CRUD routes
app.use("/upload", uploadRoutes); // Add upload routes

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
