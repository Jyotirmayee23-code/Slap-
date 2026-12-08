
let scene = 0;
let audioContext;

const message = document.getElementById("message");
const button = document.getElementById("action");
const heading = document.getElementById("heading");

function sound(frequency, duration, type = "sine", volume = .15) {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      .001, audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.log("Audio unavailable");
  }
}

function slapSound() {
  if (!audioContext) return;

  const duration = .22;
  const buffer = audioContext.createBuffer(
    1,
    audioContext.sampleRate * duration,
    audioContext.sampleRate
  );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) *
      Math.pow(1 - i / data.length, 2);
  }

  const source = audioContext.createBufferSource();
  const gain = audioContext.createGain();

  source.buffer = buffer;
  gain.gain.value = .75;

  source.connect(gain);
  gain.connect(audioContext.destination);
  source.start();

  sound(110, .3, "sine", .45);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  voice.rate = 1.05;
  voice.pitch = 1.5;
  voice.volume = 1;

  window.speechSynthesis.speak(voice);
}

function sparkle() {
  const emojis = ["💗", "✨", "🎀", "💕", "⭐"];

  for (let i = 0; i < 18; i++) {
    const item = document.createElement("div");

    item.className = "sparkle";
    item.innerText = emojis[
      Math.floor(Math.random() * emojis.length)
    ];

    item.style.left = Math.random() * 100 + "vw";
    item.style.top = (55 + Math.random() * 40) + "vh";
    item.style.fontSize = (18 + Math.random() * 20) + "px";

    document.body.appendChild(item);
    setTimeout(() => item.remove(), 2200);
  }
}

button.addEventListener("click", nextScene);

function nextScene() {
  scene++;

  if (scene === 1) {
    heading.innerText = "A little closer... 🎀";
    message.innerHTML =
      "Awww! Don't be shy! Come a little closer! 💕";

    button.innerText = "Okay, I'm coming!";

    sound(650, .15);
    speak("Awww! Don't be shy! Come a little closer!");
  }

  else if (scene === 2) {
    heading.innerText = "WAIT FOR IT... 😇";
    message.innerHTML =
      "Are you ready for your surprise?<br>Hehehe... 💗";

    button.innerText = "SHOW ME THE SURPRISE!";

    sound(500, .2);
    speak("Are you ready for your surprise?");
  }

  else if (scene === 3) {
    button.classList.add("hidden");
    message.innerHTML =
      "ANGEL HAS ACTIVATED HER SECRET POWER! 😈";

    speak("SURPRISE!");

    setTimeout(() => {
      document.body.classList.add("slapping", "shake");

      setTimeout(() => {
        slapSound();

        document.getElementById("impact")
          .classList.add("show");

        sparkle();

        document.body.classList.remove("shake");
      }, 390);

      setTimeout(finish, 1600);
    }, 650);
  }
}

function finish() {
  document.body.classList.remove("slapping");

  document.getElementById("paw").style.display = "none";
  document.getElementById("impact").classList.remove("show");

  heading.innerText = "SURPRISEEEE!!! 💗";

  message.innerHTML =
    "HAHAHAHA! 😂<br><br>" +
    "YOU JUST GOT VIRTUALLY SLAPPED BY ANGEL! 🐾💥" +
    "<br><br>Now behave yourself, okay? 🎀";

  button.classList.remove("hidden");
  button.innerText = "Hug Angel 💗";

  button.onclick = () => {
    message.innerHTML =
      "Awww! Angel forgives you! 💗🐱<br>" +
      "Sending you lots of love!";

    speak("Angel forgives you!");
    sparkle();
    sound(750, .3);

    button.innerText = "THE END 💕";
    button.disabled = true;
  };

  speak("Surprise! You just got virtually slapped by Angel! Now behave yourself!");
  sparkle();
}
