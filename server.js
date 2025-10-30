import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import chatRoute from "./routes/chatRoute.js";
import textToImageRoute from "./routes/textToImageRoute.js";
import imageToTextRoute from "./routes/imageToTextRoute.js";
import upscaleRoute from "./routes/upscaleRoute.js";
import textToVideoRoute from "./routes/textToVideoRoute.js";
import imageEditRoute from "./routes/imageEditRoute.js";
import styleTransferRoute from "./routes/styleTransferRoute.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ ROUTES
app.use("/api_ai/chat", chatRoute);
app.use("/api_ai/text_to_image", textToImageRoute);
app.use("/api_ai/image_to_text", imageToTextRoute);
app.use("/api_ai/upscale", upscaleRoute);
app.use("/api_ai/text_to_video", textToVideoRoute);
app.use("/api_ai/image_edit", imageEditRoute);
app.use("/api_ai/style_transfer", styleTransferRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 API berjalan di port ${PORT}`);
});
