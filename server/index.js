import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { mockDesign } from "./mockDesign.js";
import { generateSystemDesign } from "./openaiService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "System Design Visualizer API is running." });
});

app.post("/generate-design", async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log("Received prompt:", prompt);

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    let design;

    try {
      design = await generateSystemDesign(prompt);
      console.log("AI design generated successfully");
    } catch (aiError) {
      console.error("OpenAI failed, using mock fallback:", aiError.message);
      design = mockDesign;
    }

    return res.json({
      success: true,
      prompt,
      design,
    });
  } catch (error) {
    console.error("Generate design error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});