/* =========================================================
   script.js
   Features:
   1. Mobile navigation menu toggle
   2. Theme switching (light / dark, remembered between visits)
   3. Contact form validation
   Each feature checks that its elements exist, so this one file
   works on every page (index.html, projects.html, etc.).
   ========================================================= */


/* ---------- 1. MOBILE MENU TOGGLE ---------- */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu after a nav link is clicked
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* ---------- 2. THEME SWITCHING ---------- */
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

// Apply the saved theme when the page loads
try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }
} catch (error) {
  // Storage unavailable: the default theme is used
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", newTheme);

    try {
      localStorage.setItem("theme", newTheme);
    } catch (error) {
      // Ignore: the theme just won't be remembered
    }
  });
}


/* ---------- 3. FORM VALIDATION ---------- */
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("form-status");

  // Show an error under a field
  function showError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.classList.add("invalid");
  }

  // Clear the error under a field
  function clearError(input) {
    document.getElementById(input.id + "-error").textContent = "";
    input.classList.remove("invalid");
  }

  // Each function returns true if the field is valid
  function validateName() {
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Please enter your full name (at least 2 characters).");
      return false;
    }
    clearError(nameInput);
    return true;
  }

  function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      return false;
    }
    clearError(emailInput);
    return true;
  }

  function validateMessage() {
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Your message must be at least 10 characters.");
      return false;
    }
    clearError(messageInput);
    return true;
  }

  // Check each field as the user leaves it
  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  // Check everything on submit
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Run all checks (not short-circuited, so every error shows at once)
    const nameOk = validateName();
    const emailOk = validateEmail();
    const messageOk = validateMessage();

    if (nameOk && emailOk && messageOk) {
      formStatus.textContent = "Thank you! Your message has been sent.";
      contactForm.reset();
    } else {
      formStatus.textContent = "Please fix the errors above and try again.";
    }
  });
}