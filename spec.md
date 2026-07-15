# Blox Bro — Spec

Project 7 on the roadmap (AI-Powered Feature). A new topic-flexible project — builds on Project 4's backend/API skills, not on any earlier project's code directly. Stayed with Blox Fruits as the topic.

## Functional

**Blox Bro** is a fan-companion chatbot — a friendly, straightforward guide NPC for Blox Fruits.

- Answers questions about the game (fruits, swords, fighting styles, islands, bosses, leveling, PvP, trading) and official Blox Fruits merch.
- Anything off-topic gets a polite redirect back to Blox Fruits — it won't chat about unrelated things.
- **Conversation memory:** the chat remembers earlier messages in the same conversation (a "Clear conversation" button starts fresh), and the conversation is saved in the browser (`localStorage`) so closing and reopening the page doesn't lose it.

## Technical

**Stack:** Node.js + Express backend, calling the Anthropic API directly (`@anthropic-ai/sdk`). Frontend is plain HTML/CSS/JS, no build step.

**Model:** `claude-haiku-4-5` — chosen for cost and speed. A simple Q&A/chat companion doesn't need a more expensive, more powerful model; Haiku keeps responses fast and the $5 API credit balance lasting a very long time even with daily use.

**Persona:** defined entirely via the system prompt sent with every request — instructs the model to stay in character as Blox Bro and to only answer Blox Fruits (game + merch) topics, declining anything else.

**"Stateless API, application-managed memory":** the Messages API itself has no memory between requests — every request must include the *full* conversation so far. The frontend keeps the conversation as an array of `{role, content}` messages, appends each new user message before sending, and appends Claude's reply after receiving it. The full array is saved to `localStorage` after every message, and reloaded from there on page load — this is what makes the chat feel like it "remembers" across reloads, even though the backend itself keeps no session state.

**Backend (`server.js`):**
- `POST /api/chat` — body `{ messages: [...] }`; forwards the array straight to `client.messages.create()` along with the fixed system prompt, and returns `{ reply: "..." }` (the text of Claude's response).
- API key read from `ANTHROPIC_API_KEY` in a local, gitignored `.env` (loaded via `dotenv`) — never committed to git. For live hosting, the same variable needs to be set in the Render dashboard, same pattern as the Turso credentials in Project 6.

**Frontend (`public/`):** a chat-bubble UI (dark theme, matching the palette used in Projects 4/5/6) with a text input, a typing indicator while waiting on the API, and a "Clear conversation" button that empties both the on-screen chat and the saved `localStorage` history.

## Status
**Complete, including live hosting.** Built and tested end-to-end against the live Anthropic API (both on-topic and off-topic requests confirmed working correctly). Pushed to a public GitHub repo (`jakeliu13121-max/blox-bro-chatbot`) and deployed live on Render: https://blox-bro-chatbot.onrender.com/
