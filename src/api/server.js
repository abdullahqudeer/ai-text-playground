import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import { generateText } from "../aiClient.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON body
app.use(bodyParser.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "AI API is running" });
});

// Main AI generation endpoint
app.post("/generate", async (req, res) => {
  try {
    const {
      input,
      temperature = 1,
      provider = "openai",
      history = [],
    } = req.body;

    if (!input || typeof input !== "string") {
      return res
        .status(400)
        .json({ error: "Missing or invalid 'input' in request body" });
    }

    if (typeof temperature !== "number" || temperature < 0 || temperature > 2) {
      return res
        .status(400)
        .json({ error: "'temperature' must be a number between 0 and 2" });
    }

    const { reply, history: updatedHistory } = await generateText({
      input,
      temperature,
      provider,
      history,
    });

    res.json({ reply, history: updatedHistory });
  } catch (err) {
    console.error("Error in /generate:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`AI API server running on http://localhost:${PORT}`);
});
