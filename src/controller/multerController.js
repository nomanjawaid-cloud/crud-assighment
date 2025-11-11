// Single file upload handler
export const uploadSingleFile = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    res.status(200).json({
      message: "File uploaded successfully",

      file: {
        filename: req.file.filename,
        originalname: req.file.originalname,
        size: req.file.size,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Multiple files upload handler
export const uploadMultipleFiles = (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files uploaded" });
    }

    const fileData = req.files.map((file) => ({
      filename: file.filename,
      originalname: file.originalname,
      size: file.size,
    }));

    res.status(200).json({
      message: `${req.files.length} files uploaded successfully`,
      files: fileData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
