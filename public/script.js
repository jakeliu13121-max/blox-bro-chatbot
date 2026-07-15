const STORAGE_KEY = "bloxBroConversation";

const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const clearBtn = document.getElementById("clear-btn");

let conversation = loadConversation();

function loadConversation() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveConversation() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversation));
}

function renderMessage(role, text) {
  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return div;
}

function renderAll() {
  chatWindow.innerHTML = "";
  if (conversation.length === 0) {
    renderMessage(
      "assistant",
      "Yo! I'm Blox Bro, your Blox Fruits guide. Ask me about fruits, swords, fighting styles, islands, or merch!"
    );
    return;
  }
  for (const msg of conversation) {
    renderMessage(msg.role, msg.content);
  }
}

async function sendMessage(text) {
  conversation.push({ role: "user", content: text });
  renderMessage("user", text);
  saveConversation();

  const typing = document.createElement("div");
  typing.className = "typing-indicator";
  typing.textContent = "Blox Bro is typing...";
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  chatInput.disabled = true;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation }),
    });

    typing.remove();

    if (!res.ok) {
      throw new Error("Request failed");
    }

    const data = await res.json();
    conversation.push({ role: "assistant", content: data.reply });
    renderMessage("assistant", data.reply);
    saveConversation();
  } catch (err) {
    typing.remove();
    renderMessage("error", "Blox Bro couldn't respond. Try again in a moment.");
  } finally {
    chatInput.disabled = false;
    chatInput.focus();
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = "";
  sendMessage(text);
});

clearBtn.addEventListener("click", () => {
  conversation = [];
  saveConversation();
  renderAll();
});

renderAll();
