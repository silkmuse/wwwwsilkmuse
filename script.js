
// ============================================
// SILKMUSE PHOTOGRAPHY HOUSE
// Interactive website experience
// ============================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. PAGE LOADER
  const loader = document.getElementById("loader");

  const hideLoader = () => {
    if (loader) {
      loader.classList.add("hide");
    }

    document.body.classList.remove("loading");
  };

  window.addEventListener("load", () => {
    setTimeout(hideLoader, 900);
  }, { once: true });

  // Handle cases where the page has already loaded
  if (document.readyState === "complete") {
    setTimeout(hideLoader, 900);
  }

  // Safety fallback
  setTimeout(hideLoader, 3500);

  // 2. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. STICKY HEADER
  const header = document.getElementById("header");

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 100);
    };

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });

    updateHeader();
  }

  // 4. SCROLL REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // 5. CINEMATIC HERO PARALLAX
  const heroImage = document.querySelector(".hero-image");

  const supportsFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (heroImage && supportsFinePointer) {

    window.addEventListener("scroll", () => {
      if (window.scrollY < window.innerHeight) {
        heroImage.style.setProperty(
          "--parallax",
          `${window.scrollY * 0.12}px`
        );
      }
    }, { passive: true });

  }

  // 6. INTERACTIVE CURSOR GLOW
  const cursorGlow = document.querySelector(".cursor-glow");

  if (cursorGlow && supportsFinePointer) {

    window.addEventListener("pointermove", event => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });

  }

  // 7. COLLECTION CARD INTERACTION
  const cards = document.querySelectorAll(".collection-card");

  cards.forEach(card => {

    card.addEventListener("pointermove", event => {

      if (!supportsFinePointer) return;

      const bounds = card.getBoundingClientRect();

      card.style.setProperty(
        "--mouse-x",
        `${event.clientX - bounds.left}px`
      );

      card.style.setProperty(
        "--mouse-y",
        `${event.clientY - bounds.top}px`
      );

    });

  });

  // 8. SMOOTH SECTION NAVIGATION
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", event => {

      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });
      }

    });

  });

});