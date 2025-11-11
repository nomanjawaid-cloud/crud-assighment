import express from "express";
import multer from "multer";

const router = express.Router();

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

// Single & Multiple upload middleware
const singleFileUpload = upload.single("file");
const multiFileUpload = upload.array("files", 10);

// Routes
router.post("/upload", singleFileUpload, (req, res) => {
  try {
  } catch (error) {}
  res.json({
    file: req.file,
    message: "Single file uploaded successfully!",
  });
});

router.post("/multi-files-upload", multiFileUpload, (req, res) => {
  res.json({
    files: req.files,
    message: "Multiple files uploaded successfully!",
  });
});

export default router;
