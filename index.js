// // Basic helpers & DOM refs
// document.getElementById("year").textContent = new Date().getFullYear();

// // EmailJS init (replace with your public key)
// if (window.emailjs) {
//   emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");
// }

// // Theme persistence
// const themeToggle = document.getElementById("darkModeToggle");
// const prefersLight = localStorage.getItem("theme") === "light";
// if (prefersLight) document.body.classList.add("light");
// themeToggle.textContent = document.body.classList.contains("light")
//   ? "🌞"
//   : "🌙";

// themeToggle.addEventListener("click", () => {
//   document.body.classList.toggle("light");
//   const isLight = document.body.classList.contains("light");
//   themeToggle.textContent = isLight ? "🌞" : "🌙";
//   localStorage.setItem("theme", isLight ? "light" : "dark");
// });

// // Mobile menu
// const hamburger = document.querySelector(".hamburger");
// const mobileMenu = document.querySelector(".mobile-menu");
// hamburger.addEventListener("click", () => {
//   const expanded = hamburger.getAttribute("aria-expanded") === "true";
//   hamburger.setAttribute("aria-expanded", String(!expanded));
//   if (mobileMenu.hasAttribute("hidden")) {
//     mobileMenu.removeAttribute("hidden");
//   } else {
//     mobileMenu.setAttribute("hidden", "");
//   }
// });

// // Close mobile menu when link clicked
// mobileMenu.addEventListener("click", (e) => {
//   if (e.target.tagName === "A") {
//     mobileMenu.setAttribute("hidden", "");
//     hamburger.setAttribute("aria-expanded", "false");
//   }
// });

// // Smooth focus-visible styles for keyboard users
// document.addEventListener(
//   "keydown",
//   (e) => {
//     if (e.key === "Tab") document.body.classList.add("user-is-tabbing");
//   },
//   { once: true }
// );

// // IntersectionObserver for reveal animations
// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add("is-visible");
//         observer.unobserve(entry.target);
//       }
//     });
//   },
//   { threshold: 0.12 }
// );

// document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// // Populate dynamic small UI pieces (if any) - e.g. projects / skills could be populated here

// // Contact form handling with EmailJS (replace service/template IDs)
// const contactForm = document.getElementById("contactForm");
// const formStatus = document.getElementById("formStatus");

// contactForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const name = contactForm.name.value.trim();
//   const email = contactForm.email.value.trim();
//   const message = contactForm.message.value.trim();
//   if (!name || !email || !message) {
//     formStatus.textContent = "Please fill all fields.";
//     return;
//   }

//   // show pending
//   formStatus.textContent = "Sending…";

//   if (!window.emailjs) {
//     // Fallback (no EmailJS loaded) — show demo response
//     setTimeout(() => {
//       formStatus.textContent =
//         "Message sent (demo). Replace EmailJS keys to enable real sending.";
//       contactForm.reset();
//     }, 900);
//     return;
//   }

//   emailjs
//     .send("service_vp1xm18", "template_pg2c9uq", { name, email, message })
//     .then(() => {
//       formStatus.textContent = "✅ Message sent. Thank you!";
//       contactForm.reset();
//     })
//     .catch((err) => {
//       console.error("EmailJS error:", err);
//       formStatus.textContent = "❌ Failed to send. Try again later.";
//     });
// });


// ==========================
// Portfolio Script (Final Version)
// ==========================

// Basic helpers & DOM refs
document.getElementById("year").textContent = new Date().getFullYear();

// ✅ Initialize EmailJS
if (window.emailjs) {
  emailjs.init("YOUR_EMAILJS_PUBLIC_KEY"); // Replace with your actual EmailJS Public Key
}

// 🌙 Theme persistence (Dark / Light Mode)
const themeToggle = document.getElementById("darkModeToggle");
const prefersLight = localStorage.getItem("theme") === "light";

if (prefersLight) document.body.classList.add("light");
themeToggle.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggle.textContent = isLight ? "🌞" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// 🍔 Mobile Menu
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", String(!expanded));
    if (mobileMenu.hasAttribute("hidden")) {
      mobileMenu.removeAttribute("hidden");
    } else {
      mobileMenu.setAttribute("hidden", "");
    }
  });

  // Close mobile menu when a link is clicked
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mobileMenu.setAttribute("hidden", "");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

// ♿ Smooth focus-visible styles for keyboard users
document.addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Tab") document.body.classList.add("user-is-tabbing");
  },
  { once: true }
);

// ✨ IntersectionObserver for reveal animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ==========================
// ✉️ Contact Form Handling
// ==========================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    const time = new Date().toLocaleString();

    if (!name || !email || !message) {
      formStatus.textContent = "⚠️ Please fill in all fields.";
      return;
    }

    // Show pending message
    formStatus.textContent = "⏳ Sending...";

    if (!window.emailjs) {
      // Fallback demo (if EmailJS script not loaded)
      setTimeout(() => {
        formStatus.textContent =
          "✅ Message sent (demo mode). Replace EmailJS keys for live sending.";
        contactForm.reset();
      }, 900);
      return;
    }

    // ✅ Send using your correct EmailJS service/template IDs
    emailjs
      .send("service_vp1xm18", "template_dj6v9xi", {
        name,
        email,
        message,
        time,
      })
      .then(() => {
        formStatus.textContent = "✅ Message sent successfully! Thank you!";
        contactForm.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        formStatus.textContent = "❌ Failed to send. Please try again later.";
      });
  });
}
