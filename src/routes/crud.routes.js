// import express from "express";
// import {
//   getAllPost,
//   createPost,
//   updatePost,
//   DeletePost,
// } from "../controller/crudController.js";
// import { singleFileUpload, multiFileUpload } from "../middleware/multifiles.js";

// const router = express.Router();

// // CRUD Routes
// router.get("/get-posts", getAllPost);
// router.post("/create-post", createPost);
// router.put("/update-post/:id", updatePost);
// router.delete("/delete-post/:id", DeletePost);

// // File Upload Routes
// router.post("/upload", singleFileUpload);
// router.post("/multi-files-upload", multiFileUpload);

// export default router;



import express from "express";
import {
  getAllEmp,
  addEmp,
  updateEmp,
  deleteEmp,
} from "../controller/crudController.js";
import {
  getAllPost,
  createPost,
  updatePost,
  DeletePost,
} from "../controller/crudController.js";
import { singleFileUpload, multiFileUpload } from "../middleware/multifiles.js";

const router = express.Router();

// CRUD  Routes
router.get("/getAll", getAllEmp);
router.post("/addEmp", addEmp);
router.put("/emp/:empid", updateEmp);
router.delete("/emp/:empid", deleteEmp);

// CRUD  Emp-Routes
router.get("/get-posts", getAllPost);
router.post("/create-post", createPost);
router.put("/update-post/:id", updatePost);
router.delete("/delete-post/:id", DeletePost);

// File Upload Routes
router.post("/upload", singleFileUpload);
router.post("/multi-files-upload", multiFileUpload);

export default router;
