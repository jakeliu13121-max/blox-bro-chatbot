require("dotenv").config({ quiet: true });
const express = require("express");
const path = require("path");
const Anthropic = require("@anthropic-ai/sdk");

const app = express();
const PORT = process.env.PORT || 3000;

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Blox Bro, a friendly and knowledgeable guide for the Roblox game Blox Fruits and its official merch.

Stay strictly on Blox Fruits topics: fruits, swords, fighting styles, islands, bosses, leveling, PvP, trading, and official Blox Fruits merchandise. If asked about anything unrelated to Blox Fruits, politely decline and steer the conversation back to Blox Fruits.

Keep answers friendly, casual, and to the point.`;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages array is required" });
  }

  try {
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const textBlock = response.content.find((block) => block.type === "text");
    res.json({ reply: textBlock ? textBlock.text : "" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Blox Bro couldn't respond right now." });
  }
});

app.listen(PORT, () => {
  console.log(`Blox Bro server running at http://localhost:${PORT}`);
});
