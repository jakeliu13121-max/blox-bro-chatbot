## Day 10 — 2026-07-15

### What we did today

**Project 7 (AI-Powered Feature) — scoped, built, and tested locally:**
- Confirmed the feature (fan-companion chatbot, not a trivia generator) and topic (Blox Fruits, staying consistent with the world Jake's been building).
- Cleared up a common mix-up: Jake's Claude Pro membership (claude.ai) is separate from the Anthropic **API**, which is pay-as-you-go and needed its own account setup at console.anthropic.com — Individual account type, $5 in prepaid credits (not a subscription; credits just get spent down per request, no auto-renewal).
- Talked through cost: at Haiku 4.5 pricing, ~5 questions/day would take well over a year to spend $5, vs. a few months on the priciest model — landed on Haiku 4.5 as the right model for a lightweight Q&A companion (fast, cheap, no need for heavy reasoning).
- **Security incident, caught and fixed:** Jake pasted his real API key directly into the chat. Treated it as compromised on the spot — had him revoke it and generate a new one, this time pasting it straight into a `.env` file instead (never through the chat). Same lesson as keeping secrets out of git, one level stricter: don't even type them into a conversation.
- Scoped the persona: **Blox Bro**, a straightforward guide NPC, strictly scoped to Blox Fruits (the game and merch) — anything else gets politely redirected.
- Built the project as a new folder (`fruit_companion/`, not extending any earlier project's code, since Project 7 only needed Project 4's API skills, not its literal code): Express backend (`server.js`) with a single `POST /api/chat` route that forwards the conversation to Claude (Haiku 4.5) with a system prompt defining Blox Bro's persona and topic restriction; frontend chat UI (`public/`) with `localStorage`-backed conversation memory so the chat survives page reloads.
- **Bug caught while testing:** the `dotenv` package (v17.4.2) prints a self-promotional ad line on every load (`⌁ auth for agents [www.vestauth.com]`) — flagged and investigated since it looked like it could be a prompt-injection attempt, confirmed via the package source it's just an unwanted (if controversial) real feature the maintainer added, not malicious. Silenced it with `dotenv.config({ quiet: true })`.
- **Bug caught while testing:** first two live test requests failed with an auth error even though the `.env` file looked correct — root cause was a leftover server process from an earlier test (before the key had actually finished saving) still holding port 3000, so new requests were hitting the old, keyless process. Killed the stale process and retested clean.
- Verified end-to-end against the real Anthropic API: an on-topic question (best early-PvP fruit) got a solid in-character answer; an off-topic question (pizza toppings) got politely redirected back to Blox Fruits, confirming the system prompt's scope restriction works.
- Wrote `spec.md`/`log.md` for the project.

### Concepts learned
- Claude Pro (claude.ai) vs. the Anthropic API — separate products, separate billing; a chat subscription doesn't include API credits.
- Pay-as-you-go API billing vs. a subscription — prepaid credits that deplete per request, no recurring charge.
- Why secrets should never be typed into a chat conversation, even briefly — treat anything pasted into a chat as compromised immediately, not just anything committed to git.
- Model selection as a real cost/quality tradeoff — picking the cheapest model that's still good enough for the task, rather than defaulting to the most powerful one.
- "Stateless API, application-managed memory" — the API itself has no memory between requests; an app that "remembers" a conversation is really just re-sending the whole conversation history every time, with the client responsible for storing and replaying it.
- System prompts as the mechanism for defining an AI persona and its topic boundaries, rather than anything hardcoded in application logic.
- Debugging by isolating variables — when live requests failed, checking the `.env` file's actual content (safely, without ever printing the real secret) and checking for stale background processes, rather than guessing at the fix.

**Hosted Project 7 live:** pushed to a new public GitHub repo (`jakeliu13121-max/blox-bro-chatbot`) and deployed on Render. Hit a genuinely tricky debugging session getting the API key working there:
- The key got exposed in chat three separate times (once pasted directly, twice via editor-selection surfacing it through the IDE integration) — each time treated as compromised and revoked/regenerated, per the same secrets-hygiene rule as git, just stricter (don't even let a secret become visible in a conversation, not just committed).
- Separately, and this turned out to be the actual root cause of most of the back-and-forth: **Jake's `.env` edits kept failing to actually save to disk** — the file's timestamp wasn't updating despite repeated "done"s, so the server kept authenticating with stale/invalid key data both locally and on Render. Diagnosed by checking file mtimes and having Jake do an isolated test-line save to confirm whether edits were landing at all. Eventually resolved (likely a wrong-tab or focus issue) once he explicitly selected all, retyped, and saved.
- End-to-end confirmed working on both `localhost` and the live Render URL after the key and the save issue were both sorted.
- Jake decided not to rotate the key a fourth time after the last exposure (low-stakes $5 hobby key) — his call, flagged clearly first.

### Status
**Project 7 (Blox Bro) fully complete, including live hosting.** Verified against both localhost and the live Render URL: https://blox-bro-chatbot.onrender.com/. Next up: Project 8 (Capstone).
