// =========================================================
// PAVITHRA'S PORTFOLIO — vanilla JavaScript
// Beginner-friendly interactions. No external JS libraries.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const year = document.getElementById("currentYear");

  // Update the copyright year automatically.
  year.textContent = new Date().getFullYear();

  // Mobile navigation: open and close the menu.
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme toggle. The dark theme is the default.
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const lightIsOn = document.body.classList.contains("light-theme");
    themeToggle.textContent = lightIsOn ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", lightIsOn ? "Switch to dark theme" : "Switch to light theme");
  });

  // Typing animation in the hero section.
  const typedText = document.getElementById("typedText");
  const phrases = ["web development", "Python programming", "data analytics", "creative problem-solving"];
  let phraseIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeWords() {
    const currentPhrase = phrases[phraseIndex];
    if (deleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }
    typedText.textContent = currentPhrase.substring(0, letterIndex);

    let delay = deleting ? 45 : 85;
    if (!deleting && letterIndex === currentPhrase.length) {
      deleting = true;
      delay = 1100;
    } else if (deleting && letterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }
    window.setTimeout(typeWords, delay);
  }
  typeWords();

  // Reveal sections when they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  // Highlight the navigation link for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  function updateActiveLink() {
    let currentSection = "home";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 150) {
        currentSection = section.id;
      }
    });
    navItems.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
  }

  // Show the back-to-top button after scrolling down.
  function handleScroll() {
    updateActiveLink();
    backToTop.classList.toggle("visible", window.scrollY > 450);
  }
  window.addEventListener("scroll", handleScroll);
  handleScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Certificate preview modal.
  const certificateButtons = document.querySelectorAll(".view-certificate");
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalPreview = document.getElementById("modalPreview");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalPreview.innerHTML = "Add your certificate image path in the button's data-image attribute.";
  }

  certificateButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      modalTitle.textContent = button.dataset.title || "Certificate preview";
      const imagePath = button.dataset.image;

      // Only show an image when a real image path has been added.
      modalPreview.innerHTML = "";
      if (imagePath) {
        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = modalTitle.textContent;
        image.className = "certificate-preview-image";
        modalPreview.appendChild(image);
      } else {
        modalPreview.textContent = "Certificate image not added yet. Add a file path to this button's data-image attribute.";
      }

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      modalClose.focus();
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Contact form: validate the fields locally. No message is sent.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFormMessage("Please fill in all fields before continuing.", "error");
      return;
    }

    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }

    showFormMessage("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
  });

  function showFormMessage(message, type) {
    formStatus.textContent = message;
    formStatus.className = "form-status " + type;
  }

  // Placeholder project and achievement links should not jump to the top.
  document.querySelectorAll('a.placeholder-link').forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this sample link with your real project, certificate, or proof URL.");
      }
    });
  });
});
