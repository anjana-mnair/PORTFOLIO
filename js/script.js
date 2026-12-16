/* -------------------------------------------------------
   ANJANA M. NAIR — PORTFOLIO INTERACTIONS
   Vanilla JavaScript only. Each section is kept simple
   so it can be understood and edited by a beginner.
   ------------------------------------------------------- */

// Mobile navigation: open/close the menu when the button is clicked.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently on screen.
const pageSections = document.querySelectorAll("main section[id]");
function updateActiveNavigation() {
  let currentSection = "home";
  pageSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
  });
  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}
window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();

// Reveal elements gently as they enter the screen.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// Simple typing animation for the hero role.
const typedText = document.getElementById("typedText");
const phrases = ["web development", "programming", "creative projects", "computer science"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const phrase = phrases[phraseIndex];
  typedText.textContent = phrase.substring(0, letterIndex);

  if (!deleting && letterIndex < phrase.length) {
    letterIndex++;
    setTimeout(typeWords, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 42);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeWords, deleting ? 1100 : 250);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) typeWords();

// Dark/light theme toggle. The selected theme stays for this page session.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
});

// Filter achievement cards by their category.
const filterButtons = document.querySelectorAll(".filter-btn");
const achievementCards = document.querySelectorAll(".achievement-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const chosenCategory = button.dataset.filter;
    achievementCards.forEach((card) => {
      card.hidden = chosenCategory !== "all" && card.dataset.category !== chosenCategory;
    });
  });
});

// Certificate preview modal. Replace the data on each button with real details.
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalProvider = document.getElementById("modalProvider");
const modalLink = document.getElementById("modalLink");
const certificateButtons = document.querySelectorAll(".certificate-preview");

certificateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalProvider.textContent = button.dataset.provider;
    modalLink.href = button.dataset.link;
    certificateModal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

function closeCertificateModal() {
  certificateModal.hidden = true;
  document.body.style.overflow = "";
}
certificateModal.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeCertificateModal);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !certificateModal.hidden) closeCertificateModal();
});

// Contact form: validate input locally. This does NOT send a message.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const fields = [name, email, subject, message];
  let isValid = true;

  fields.forEach((field) => {
    const empty = field.value.trim() === "";
    field.classList.toggle("invalid", empty || (field === email && !emailPattern.test(email.value.trim())));
    if (empty) isValid = false;
  });

  if (!emailPattern.test(email.value.trim())) {
    email.classList.add("invalid");
    isValid = false;
  }

  if (isValid) {
    formFeedback.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
    formFeedback.style.color = "#76D7A5";
    contactForm.reset();
  } else {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.style.color = "#ff8b8b";
  }
});

// Remove the error style as the user edits a field.
contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

// Footer year and back-to-top visibility.
document.getElementById("year").textContent = new Date().getFullYear();
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.style.opacity = window.scrollY > 500 ? "1" : ".65";
});
