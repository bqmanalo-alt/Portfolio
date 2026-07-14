/* ==========================================================================
   PORTFOLIO SCRIPT
   Handles: mobile nav toggle, active-section highlighting on the ruler nav,
   scroll-reveal for project sheets, animated skill dials, and a lightweight
   contact form (mailto fallback — swap in a form service if you want a
   live inbox without opening the visitor's email client).
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.getElementById("nav-toggle");
  const ruler = document.getElementById("ruler-ticks");

  if (navToggle && ruler) {
    navToggle.addEventListener("click", () => {
      const isOpen = ruler.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu after a link is tapped
    ruler.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        ruler.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- Active tick highlighting (scroll spy) ---------------- */
  const sections = document.querySelectorAll("section[id]");
  const tickLinks = document.querySelectorAll(".tick-link");

  const setActiveTick = (id) => {
    tickLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTick(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------------- Scroll reveal for project sheets & generic .reveal ---------------- */
  const revealTargets = document.querySelectorAll(".reveal, .spec-sheet");

  if ("IntersectionObserver" in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------- Animated skill dials ---------------- */
  const dials = document.querySelectorAll(".dial");
  const CIRCUMFERENCE = 2 * Math.PI * 48; // r=48, matches SVG in markup

  const animateDial = (dial) => {
    const value = parseFloat(dial.dataset.value || "0");
    const circle = dial.querySelector("circle.value");
    if (!circle) return;
    const offset = CIRCUMFERENCE - (value / 100) * CIRCUMFERENCE;
    circle.style.strokeDasharray = `${CIRCUMFERENCE}`;
    // allow the browser to paint the starting state, then animate
    requestAnimationFrame(() => {
      circle.style.strokeDashoffset = String(offset);
    });
  };

  if ("IntersectionObserver" in window && dials.length) {
    const dialObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateDial(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    dials.forEach((d) => dialObserver.observe(d));
  } else {
    dials.forEach(animateDial);
  }

  /* ---------------- Contact form (mailto fallback) ---------------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill in every field before sending.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        status.textContent = "That email address doesn't look right — please check it.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:alex.rivera@example.com?subject=${subject}&body=${body}`;

      status.textContent = "Opening your email client…";
      form.reset();
    });
  }
})();
