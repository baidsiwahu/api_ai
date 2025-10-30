import express from "express";
import multer from "multer";
import { imageToText } from "../controllers/imageToTextController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/", upload.single("image"), imageToText);

export default router;
