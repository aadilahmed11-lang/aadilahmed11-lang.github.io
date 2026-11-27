/* =========================================================
   Aadil Ahmed - Portfolio scripts
   Handles: mobile menu, header style, scroll reveal,
   active nav link, back-to-top, contact form validation.
   ========================================================= */
(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }
  navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  // Close with the Escape key (keyboard friendly)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  /* ---------- Header background + back-to-top visibility ---------- */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible")); // fallback for old browsers
  }

  /* ---------- Active navigation highlighting ---------- */
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              const active = link.getAttribute("href") === "#" + entry.target.id;
              link.classList.toggle("active", active);
              if (active) link.setAttribute("aria-current", "true");
              else link.removeAttribute("aria-current");
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" } // section counts as active near the middle of the screen
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Rules per field: returns an error message, or "" if valid
  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your name (at least 2 characters)." : ""),
    email: (v) => (!emailPattern.test(v.trim()) ? "Please enter a valid email address." : ""),
    subject: (v) => (v.trim().length < 3 ? "Please enter a subject (at least 3 characters)." : ""),
    message: (v) => (v.trim().length < 10 ? "Your message should be at least 10 characters." : ""),
  };

  function validateField(input) {
    const error = rules[input.name](input.value);
    const wrapper = input.closest(".field");
    wrapper.classList.toggle("invalid", Boolean(error));
    input.setAttribute("aria-invalid", error ? "true" : "false");
    document.getElementById(input.name + "Error").textContent = error;
    return !error;
  }

  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    const fields = Array.from(form.querySelectorAll("input, textarea"));
    const results = fields.map(validateField);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus(); // focus the first invalid field
      return;
    }

    // No backend: open the visitor's email app with the message pre-filled.
    // To receive messages directly, replace this with a form service (see README).
    const data = new FormData(form);
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    const mailto =
      "mailto:aadilahmed696@gmail.com" +
      "?subject=" + encodeURIComponent(data.get("subject")) +
      "&body=" + encodeURIComponent(body);

    window.location.href = mailto;
    status.className = "form-status ok";
    status.textContent = "Opening your email app. If nothing opens, email me directly at aadilahmed696@gmail.com.";
    form.reset();
  });
})();
