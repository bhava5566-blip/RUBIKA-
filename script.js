
function sendMessage() {
  const input = document.getElementById("message");
  const chat = document.getElementById("chat");

  const question = input.value.trim();

  if (question === "") return;

  const userMessage = document.createElement("p");
  userMessage.textContent = "You: " + question;
  chat.appendChild(userMessage);

  const reply = document.createElement("p");
  reply.textContent = "RUBIKA: Hello! I'm ready to assist you.";
  chat.appendChild(reply);

  input.value = "";
}
  
function startListening() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }

    const recognition = new webkitSpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {
        document.getElementById("message").value =
            event.results[0][0].transcript;
    };

    recognition.onerror = function() {
        alert("Voice recognition failed. Please try again.");
    };

    recognition.start();
}


