
/* SADAF SHAIKH — DARK CINEMA / CYBER LIME PORTFOLIO */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.querySelector(".navbar");
const year = document.getElementById("year");

const intro = document.getElementById("cinemaIntro");

/* Cinematic dust particles */
const particleHost = document.getElementById("cinemaParticles");

if (particleHost) {
  const particleCount = window.matchMedia("(max-width: 700px)").matches ? 18 : 32;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("i");

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${9 + Math.random() * 13}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 18}s`);
    particle.style.opacity = `${0.2 + Math.random() * 0.45}`;

    particleHost.appendChild(particle);
  }
}

/* Cinematic intro transition */
function enterPortfolio() {
  if (!intro || intro.hidden || intro.classList.contains("is-leaving")) return;

  intro.classList.add("is-leaving");
  document.body.classList.remove("intro-locked");

  window.setTimeout(() => {
    intro.hidden = true;
    window.scrollTo({ top: 0, behavior: "instant" });

    document.querySelector(".hero-copy")?.classList.add("revealed");
    document.querySelector(".hero-stage")?.classList.add("revealed");
  }, 1200);
}

/* Click anywhere on the opening screen */
intro?.addEventListener("click", enterPortfolio);

/* Keyboard accessibility */
intro?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    enterPortfolio();
  }
});

/* Escape also opens the portfolio */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && intro && !intro.hidden) {
    enterPortfolio();
  }
});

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
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => {
    element.classList.add("revealed");
  });
}

console.log("Sadaf Shaikh Portfolio — Full Screen Cinematic Intro Loaded.");
