// import dotenv from "dotenv";
// import express from "express";
// import multer from "multer";

// // with storage config
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     // normal doc code
//     // cb(null, '/tmp/my-uploads')

//     // change show the  real file path
//     cb(null, "./upload");
//   },
//   filename: function (req, file, cb) {
//     // remove this line
//     // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)

//     // old line
//     // cb(null, file.fieldname + '-' + uniqueSuffix)
//     cb(null, file.originalname);
//   },
// });

// const app = express();

// const router = express.Router();
// const API_BASE = process.env.API_BASE || "https://jsonplaceholder.typicode.com";

// // storage file config
// const Upload = multer({ storage });

// app.use(express.json());
// app.use("/", router);

// app.get("/", (req, res) => {
//   res.send("Hello World ");
// });

// // single file upload
// app.post("/api/upload", Upload.single("file"), (req, res) => {
//   res.json(req.file);
// });

// // Multifile upload
// app.post("/api/multi-files-upload", Upload.array("files", 10), (req, res) => {
//   res.json(req.file);
// });

// const PORT = process.env.PORT || 8000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// export default router;

// ok code

// import multer from "multer";

// // Storage configuration
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "./upload");
//   },

//   filename: function (req, file, cb) {
//     cb(null, file.originalname);
//   },
// });

// // Create multer instance
// const upload = multer({ storage });

// // Export the middleware functions
// export const singleFileUpload = upload.single("file");
// export const multiFileUpload = upload.array("files", 10);

// export default upload;

import multer from "multer";

// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./upload");
  },
  // show original filename
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

// Create multer upload instance
const upload = multer({ storage });

// Export upload middleware functions
export const singleFileUpload = upload.single("file");
export const multiFileUpload = upload.array("files", 10);

export default upload;
