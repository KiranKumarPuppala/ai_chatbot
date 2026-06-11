const chatWindow = document.getElementById("chat-window");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const modelSelect = document.getElementById("model-select");

function appendMessage(role, text = "") {
  const div = document.createElement("div");
  div.classList.add("message", role);
  div.textContent = text;
  chatWindow.appendChild(div);
  scrollToBottom();
  return div;
}

function scrollToBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function setInputEnabled(enabled) {
  userInput.disabled = !enabled;
  sendBtn.disabled = !enabled;
}

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  userInput.value = "";
  userInput.style.height = "auto";
  setInputEnabled(false);

  appendMessage("user", message);

  const assistantBubble = appendMessage("assistant");
  assistantBubble.classList.add("typing");

  const model = modelSelect.value;

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, model }),
    });

    if (!response.ok) {
      assistantBubble.classList.remove("typing");
      assistantBubble.classList.add("error");
      assistantBubble.textContent = `Server error: ${response.status}`;
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const parts = buffer.split("\n\n");
      buffer = parts.pop();

      for (const part of parts) {
        const line = part.trim();
        if (!line.startsWith("data:")) continue;
        const token = line.slice(5);

        if (token === "[DONE]") {
          assistantBubble.classList.remove("typing");
          setInputEnabled(true);
          userInput.focus();
          return;
        }

        if (token.startsWith("[ERROR]")) {
          assistantBubble.classList.remove("typing");
          assistantBubble.classList.add("error");
          assistantBubble.textContent = token.slice(7).trim();
          setInputEnabled(true);
          return;
        }

        assistantBubble.textContent += token;
        scrollToBottom();
      }
    }
  } catch (err) {
    assistantBubble.classList.remove("typing");
    assistantBubble.classList.add("error");
    assistantBubble.textContent = `Connection error: ${err.message}`;
  } finally {
    assistantBubble.classList.remove("typing");
    setInputEnabled(true);
    userInput.focus();
  }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

userInput.addEventListener("input", () => {
  userInput.style.height = "auto";
  userInput.style.height = Math.min(userInput.scrollHeight, 140) + "px";
});
