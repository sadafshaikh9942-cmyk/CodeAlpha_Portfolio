/* =========================================================
   SADAF SHAIKH — CYBER LIME PORTFOLIO INTERACTIONS
   ========================================================= */

const pageLoader = document.getElementById("pageLoader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.querySelector(".navbar");
const pageProgress = document.getElementById("pageProgress");
const cursorGlow = document.getElementById("cursorGlow");
const particleCanvas = document.getElementById("particleCanvas");
const year = document.getElementById("year");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Page loader */
window.addEventListener("load", () => {
  window.setTimeout(() => pageLoader?.classList.add("is-hidden"), 350);
});
window.setTimeout(() => pageLoader?.classList.add("is-hidden"), 1800);

/* Footer year */
if (year) year.textContent = new Date().getFullYear();

/* Mobile navigation */
function closeMenu() {
  navLinks?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks?.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

/* Scroll effects: navbar, progress and active section */
const sectionLinks = [...document.querySelectorAll(".nav-link")];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (pageProgress) pageProgress.style.width = `${progress}%`;
  navbar?.classList.toggle("scrolled", window.scrollY > 24);

  let currentId = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) currentId = section.id;
  });

  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

/* Scroll reveal */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("revealed"));
}

/* Cursor glow */
if (hasFinePointer && cursorGlow && !prefersReducedMotion) {
  document.body.classList.add("has-pointer");
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

/* Magnetic buttons — subtle movement only */
if (hasFinePointer && !prefersReducedMotion) {
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.07}px, ${y * 0.12 - 2}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

/* Project card tilt */
if (hasFinePointer && !prefersReducedMotion) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const visual = card.querySelector(".project-visual");
    if (!visual) return;

    card.addEventListener("pointermove", (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 4}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      visual.style.transform = "";
    });
  });
}

/* Lightweight ambient particle field */
if (particleCanvas && !prefersReducedMotion) {
  const context = particleCanvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;
  let animationFrame = 0;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    particleCanvas.width = Math.floor(width * ratio);
    particleCanvas.height = Math.floor(height * ratio);
    particleCanvas.style.width = `${width}px`;
    particleCanvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(48, Math.floor((width * height) / 26000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.25 + 0.35,
      speed: Math.random() * 0.18 + 0.035,
      alpha: Math.random() * 0.35 + 0.12
    }));
  }

  function drawParticles() {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      if (particle.y < -5) {
        particle.y = height + 5;
        particle.x = Math.random() * width;
      }
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(194, 255, 88, ${particle.alpha})`;
      context.fill();
    });
    animationFrame = window.requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  drawParticles();
  window.addEventListener("resize", resizeCanvas, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(animationFrame);
    } else {
      drawParticles();
    }
  });
}

/* Prevent empty hash jumps if the user clicks the logo while already at top */
document.querySelectorAll('a[href="#home"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (window.location.hash === "#home") window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
});

console.log("Sadaf Shaikh Portfolio — Cyber Lime redesign loaded.");
