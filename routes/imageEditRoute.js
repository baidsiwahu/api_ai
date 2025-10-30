import express from "express";
import multer from "multer";
import { editImage } from "../controllers/imageEditController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/", upload.single("image"), editImage);

export default router;
