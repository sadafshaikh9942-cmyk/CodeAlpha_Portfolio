/* SADAF SHAIKH — CYBER LIME PORTFOLIO + DARK CINEMA INTRO */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.querySelector(".navbar");
const year = document.getElementById("year");

const intro = document.getElementById("cinemaIntro");
const enterButton = document.getElementById("enterExperience");
const skipButton = document.getElementById("skipIntro");
const soundButton = document.getElementById("cinemaSound");
const soundLabel = document.getElementById("cinemaSoundLabel");

let ambientContext = null;
let ambientNodes = [];
let ambientEnabled = false;

/* Create a subtle ambient drone locally with Web Audio.
   No music file or external audio download is required. */
function startAmbientSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    soundLabel.textContent = "AUDIO NOT SUPPORTED";
    return;
  }

  try {
    ambientContext = ambientContext || new AudioContextClass();

    if (ambientContext.state === "suspended") {
      ambientContext.resume();
    }

    const master = ambientContext.createGain();
    master.gain.setValueAtTime(0.0001, ambientContext.currentTime);
    master.gain.exponentialRampToValueAtTime(
      0.045,
      ambientContext.currentTime + 2.2
    );
    master.connect(ambientContext.destination);

    const low = ambientContext.createOscillator();
    low.type = "sine";
    low.frequency.value = 55;

    const mid = ambientContext.createOscillator();
    mid.type = "sine";
    mid.frequency.value = 82.41;

    const lowGain = ambientContext.createGain();
    lowGain.gain.value = 0.72;

    const midGain = ambientContext.createGain();
    midGain.gain.value = 0.18;

    low.connect(lowGain).connect(master);
    mid.connect(midGain).connect(master);

    low.start();
    mid.start();

    ambientNodes = [master, low, mid, lowGain, midGain];
    ambientEnabled = true;

    soundButton.classList.add("is-playing");
    soundButton.setAttribute("aria-pressed", "true");
    soundLabel.textContent = "AMBIENT SOUND ON";
  } catch (error) {
    soundLabel.textContent = "AUDIO UNAVAILABLE";
    console.warn("Ambient audio could not start:", error);
  }
}

function stopAmbientSound() {
  if (ambientContext && ambientNodes.length) {
    const master = ambientNodes[0];

    try {
      master.gain.cancelScheduledValues(ambientContext.currentTime);
      master.gain.setTargetAtTime(
        0.0001,
        ambientContext.currentTime,
        0.18
      );

      window.setTimeout(() => {
        ambientNodes.slice(1, 3).forEach((node) => {
          try {
            node.stop();
          } catch (_) {}
        });

        ambientNodes = [];
      }, 850);
    } catch (_) {}
  }

  ambientEnabled = false;
  soundButton.classList.remove("is-playing");
  soundButton.setAttribute("aria-pressed", "false");
  soundLabel.textContent = "AMBIENT SOUND OFF";
}

soundButton.addEventListener("click", () => {
  if (ambientEnabled) {
    stopAmbientSound();
  } else {
    startAmbientSound();
  }
});

/* Cinematic dust particles */
const particleHost = document.getElementById("cinemaParticles");

if (particleHost) {
  const particleCount = window.matchMedia("(max-width: 700px)").matches
    ? 18
    : 32;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("i");

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${9 + Math.random() * 13}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 18}s`);
    particle.style.opacity = `${0.2 + Math.random() * 0.45}`;

    particleHost.appendChild(particle);
  }
}

/* Intro transition */
function enterPortfolio() {
  if (!intro || intro.classList.contains("is-leaving")) {
    return;
  }

  intro.classList.add("is-leaving");
  document.body.classList.remove("intro-locked");

  window.setTimeout(() => {
    intro.hidden = true;
    window.scrollTo({ top: 0, behavior: "instant" });

    document.querySelector(".hero-copy")?.classList.add("revealed");
    document.querySelector(".hero-stage")?.classList.add("revealed");
  }, 1200);
}

enterButton.addEventListener("click", enterPortfolio);
skipButton.addEventListener("click", enterPortfolio);

/* Mobile navigation */
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

/* Navbar background on scroll */
function updateNavbar() {
  navbar?.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

/* Automatically update footer year */
if (year) {
  year.textContent = new Date().getFullYear();
}

/* Scroll reveal animation */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => {
    element.classList.add("revealed");
  });
}

/* Keyboard support for the opening screen */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && intro && !intro.hidden) {
    enterPortfolio();
  }
});

console.log(
  "Sadaf Shaikh Portfolio — Dark Cinema / Cyber Lime Edition Loaded."
);
