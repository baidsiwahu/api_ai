import express from "express";
import { textToVideo } from "../controllers/textToVideoController.js";
const router = express.Router();

router.post("/", textToVideo);

export default router;
