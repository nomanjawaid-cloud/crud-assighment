import express from "express";
import { validate } from "../middleware/zodMiddleware.js";
import { zodSchema } from "../schema/zodSchema.js";

const router = express.Router();

router.post("/register", validate(zodSchema), (req, res) => {
  const user = req.body;
  res.status(201).json({
    success: true,
    message: "User registered successfully!",
    data: user,
  });
});

export default router;
