

const chat = document.getElementById("chat");
const input = document.getElementById("message");

function addMessage(sender, message) {
  const p = document.createElement("p");
  p.textContent = sender + ": " + message;
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}

function speak(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
  }
}

function getReply(question) {
  const q = question.toLowerCase().trim();

  if (q.includes("hello") || q.includes("hi")) {
    return "Hello! I am RUBIKA. How can I help you?";
  }

  if (q.includes("your name")) {
    return "My name is RUBIKA, your AI assistant.";
  }

  if (q.includes("how are you")) {
    return "I am functioning perfectly. How are you?";
  }

  if (q.includes("who created you")) {
    return "I was created as a personal AI assistant project.";
  }

  if (q.includes("time")) {
    return "The current time is " +
      new Date().toLocaleTimeString();
  }

  if (q.includes("date")) {
    return "Today's date is " +
      new Date().toLocaleDateString();
  }

  if (q.includes("thank")) {
    return "You're welcome!";
  }

  if (q.includes("bye")) {
    return "Goodbye! Have a great day.";
  }

  return "I am still learning. Please ask me another question.";
}

function sendMessage() {
  const question = input.value.trim();

  if (!question) return;

  addMessage("You", question);

  const reply = getReply(question);

  addMessage("RUBIKA", reply);
  speak(reply);

  input.value = "";
}

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

// Voice recognition
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  window.startListening = function() {
    recognition.start();
  };

  recognition.onresult = function(event) {
    input.value = event.results[0][0].transcript;
    sendMessage();
  };

  recognition.onerror = function(event) {
    addMessage("RUBIKA", "Voice error: " + event.error);
  };

} else {
  window.startListening = function() {
    addMessage("RUBIKA", "Voice recognition is not supported in this browser.");
  };
}

console.log("RUBIKA is ready!");
