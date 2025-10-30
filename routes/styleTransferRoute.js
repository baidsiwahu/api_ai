import express from "express";
import multer from "multer";
import { styleTransfer } from "../controllers/styleTransferController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/", upload.single("image"), styleTransfer);

export default router;
