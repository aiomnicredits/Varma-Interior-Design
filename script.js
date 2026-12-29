/* VARMA Interior Design — Interactive Behaviors */
document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919493717190";
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header shadow on scroll
  const handleScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Active nav link highlight
    let currentId = "home";
    const offset = 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target) && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  // Subtle scroll reveal animation (also reveals anything already passed on fast jumps)
  const revealEls = document.querySelectorAll(".reveal");
  const revealPassed = () => {
    const triggerBottom = window.innerHeight + 80;
    revealEls.forEach((el) => {
      if (!el.classList.contains("visible")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < triggerBottom) {
          el.classList.add("visible");
        }
      }
    });
  };

  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealPassed, { passive: true });
    revealPassed();
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Inquiry Form -> Validation + WhatsApp redirect + Confirmation UI
  const form = document.getElementById("inquiryForm");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");
  const successSummary = document.getElementById("successSummary");
  const successWaLink = document.getElementById("successWhatsappLink");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      formError.hidden = true;
      formError.textContent = "";

      const name = document.getElementById("userName").value.trim();
      const phone = document.getElementById("userPhone").value.trim();
      const service = document.getElementById("userService").value.trim();
      const message = document.getElementById("userMessage").value.trim();

      const digitsOnly = phone.replace(/\D/g, "");

      if (name.length < 2) {
        showError("Please enter your full name.");
        document.getElementById("userName").focus();
        return;
      }

      if (digitsOnly.length < 10) {
        showError("Please enter a valid 10-digit phone number.");
        document.getElementById("userPhone").focus();
        return;
      }

      if (!service) {
        showError("Please select the service you are interested in.");
        document.getElementById("userService").focus();
        return;
      }

      const lines = [
        "Hello VARMA Interior Design (P. Venkatesh),",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
      ];

      if (message) {
        lines.push(`Details: ${message}`);
      } else {
        lines.push("Details: Please share details and a free quote for Vijayawada.");
      }

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

      successSummary.textContent = `Thanks, ${name}. Your enquiry for "${service}" is ready to send to P. Venkatesh (+91 9493717190) on WhatsApp.`;
      successWaLink.setAttribute("href", waUrl);

      form.hidden = true;
      formSuccess.hidden = false;

      // Attempt to open WhatsApp directly in a new tab
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      formSuccess.hidden = true;
      form.hidden = false;
      formError.hidden = true;
    });
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }
});
