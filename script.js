let h1 = document.querySelector("h1");
let typedText = document.getElementById("typedText");
let toggleBtn = document.getElementById("toggleVoice");
let speechBtn = document.getElementById("startSpeech");

let voiceOn = true;
let currentWord = "";

function speak(text) {
  if (!voiceOn) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  speechSynthesis.speak(utter);
}

function animateKey() {
  h1.classList.remove("animated");
  void h1.offsetWidth;
  h1.classList.add("animated");
}

function showTrail(letter) {
  const span = document.createElement("span");
  span.classList.add("floating-key");
  span.textContent = letter;
  document.body.appendChild(span);
  setTimeout(() => span.remove(), 1000);
}
window.addEventListener("keydown", (e) => {
  let key = e.key;

  if (key === "Escape") {
    currentWord = "";
    typedText.textContent = "";
    h1.textContent = "";
    return;
  }

  if (key === "Backspace") {
    currentWord = currentWord.slice(0, -1);
  } else if (key === "Enter") {
    speak(currentWord);
  } else if (key.length === 1) {
    currentWord += key;
    speak(key);
  }

  if (key === " ") {
    h1.textContent = "SPC";
  } else if (key.length === 1) {
    h1.textContent = key;
  } else {
    h1.textContent = key;
  }

  typedText.textContent = currentWord;
  animateKey();
  showTrail(key);
});

toggleBtn.addEventListener("click", () => {
  voiceOn = !voiceOn;
  toggleBtn.textContent = voiceOn ? "🔊 Voice: ON" : "🔇 Voice: OFF";
});

window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (window.SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  speechBtn.addEventListener("click", () => {
    recognition.start();
  });

  recognition.onresult = (e) => {
    const spoken = e.results[0][0].transcript.trim();
    currentWord = spoken;
    h1.textContent = spoken[0] || "";
    typedText.textContent = spoken;
    speak(spoken);
    animateKey();
    showTrail(spoken[0] || "");
  };
}
