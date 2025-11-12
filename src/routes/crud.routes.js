import express from "express";
import {
  getAllPost,
  createPost,
  updatePost,
  DeletePost,
} from "../controller/crudController.js";
import { singleFileUpload, multiFileUpload } from "../middleware/multifiles.js";

const router = express.Router();

// CRUD  Emp-Routes
router.get("/get-posts", getAllPost);
router.post("/create-post", createPost);
router.put("/update-post/:id", updatePost);
router.delete("/delete-post/:id", DeletePost);

// File Upload Routes
router.post("/upload", singleFileUpload);
router.post("/multi-files-upload", multiFileUpload);

export default router;
