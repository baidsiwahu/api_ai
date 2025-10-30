import express from "express";
import { textToImage } from "../controllers/textToImageController.js";
const router = express.Router();

router.post("/", textToImage);

export default router;
