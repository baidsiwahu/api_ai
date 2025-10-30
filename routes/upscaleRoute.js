import express from "express";
import multer from "multer";
import { upscaleImage } from "../controllers/upscaleController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/", upload.single("image"), upscaleImage);

export default router;
