(function () {
  "use strict";

  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqFine = window.matchMedia("(pointer: fine)");
  const motionOn = () => !mqReduce.matches;

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------- Header state + scroll progress ---------- */
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  let scrollTicking = false;

  function updateScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (progress) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    scrollTicking = false;
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScroll);
    }
  }
  updateScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- Scroll reveal ---------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!motionOn() || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Pointer effects (desktop, motion allowed) ---------- */
  let pointerEffectsActive = mqFine.matches && motionOn();

  function initPointerEffects() {
    if (!pointerEffectsActive) return;

    const root = document.documentElement;
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const heroGlow = document.querySelector(".hero-glow");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const tiltEls = Array.from(document.querySelectorAll(".tilt"));
    const magneticEls = Array.from(document.querySelectorAll(".magnetic"));

    if (!dot || !ring) return;
    root.classList.add("has-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let normX = 0;
    let normY = 0;
    let rafId = 0;
    let running = false;
    let visible = false;

    function applyPointerFrame() {
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;

      ring.style.transform = "translate3d(" + ringX.toFixed(2) + "px," + ringY.toFixed(2) + "px,0)";
      dot.style.transform = "translate3d(" + targetX.toFixed(2) + "px," + targetY.toFixed(2) + "px,0)";

      for (let i = 0; i < parallaxEls.length; i++) {
        const el = parallaxEls[i];
        const depth = parseFloat(el.getAttribute("data-parallax")) || 0;
        if (!depth) continue;
        const tx = (-normX * depth).toFixed(2);
        const ty = (-normY * depth).toFixed(2);
        el.style.transform = "translate3d(" + tx + "px," + ty + "px,0)";
      }

      const settled = Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25;
      if (!settled) {
        rafId = window.requestAnimationFrame(applyPointerFrame);
      } else {
        running = false;
        rafId = 0;
      }
    }

    function kick() {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(applyPointerFrame);
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        targetX = event.clientX;
        targetY = event.clientY;
        normX = (targetX / window.innerWidth - 0.5) * 2;
        normY = (targetY / window.innerHeight - 0.5) * 2;

        if (!visible) {
          visible = true;
          ringX = targetX;
          ringY = targetY;
          dot.classList.add("is-visible");
          ring.classList.add("is-visible");
        }

        if (heroGlow) {
          heroGlow.style.setProperty("--mx", ((targetX / window.innerWidth) * 100).toFixed(1) + "%");
          heroGlow.style.setProperty("--my", ((targetY / window.innerHeight) * 100).toFixed(1) + "%");
        }

        const interactive = event.target && event.target.closest ? event.target.closest("a, button, .tilt, .magnetic") : null;
        ring.classList.toggle("is-hover", Boolean(interactive));

        kick();
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      visible = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    });

    window.addEventListener(
      "blur",
      () => {
        visible = false;
        dot.classList.remove("is-visible");
        ring.classList.remove("is-visible");
      },
      { passive: true }
    );

    /* Tilt cards */
    for (let i = 0; i < tiltEls.length; i++) {
      const el = tiltEls[i];
      el.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--rx", (-py * 5).toFixed(2) + "deg");
        el.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      });
      const resetTilt = () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointerleave", resetTilt);
      el.addEventListener("pointercancel", resetTilt);
    }

    /* Magnetic buttons / links */
    for (let i = 0; i < magneticEls.length; i++) {
      const el = magneticEls[i];
      el.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const mx = (event.clientX - rect.left - rect.width / 2) * 0.22;
        const my = (event.clientY - rect.top - rect.height / 2) * 0.22;
        el.style.transform = "translate3d(" + mx.toFixed(2) + "px," + my.toFixed(2) + "px,0)";
      });
      const resetMagnet = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointerleave", resetMagnet);
      el.addEventListener("pointercancel", resetMagnet);
    }

    /* Stop idle loop when pointer leaves the page or tab is hidden */
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        running = false;
      }
    });

    /* Re-evaluate if media preferences change */
    const handlePrefChange = () => {
      pointerEffectsActive = mqFine.matches && motionOn();
      if (!pointerEffectsActive) {
        root.classList.remove("has-cursor");
        dot.classList.remove("is-visible");
        ring.classList.remove("is-visible");
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
          running = false;
        }
        parallaxEls.forEach((el) => {
          el.style.transform = "";
        });
        tiltEls.forEach((el) => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        });
        magneticEls.forEach((el) => {
          el.style.transform = "";
        });
      }
    };
    if (mqReduce.addEventListener) mqReduce.addEventListener("change", handlePrefChange);
    if (mqFine.addEventListener) mqFine.addEventListener("change", handlePrefChange);
  }

  initPointerEffects();
})();
