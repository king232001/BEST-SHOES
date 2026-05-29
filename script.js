if (window.BOUTIQUE_WHATSAPP_URL) {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = window.BOUTIQUE_WHATSAPP_URL;
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

function setMenuOpen(open) {
  if (!menu || !menuToggle) return;
  menu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  document.body.classList.toggle("nav-open", open);
}

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setMenuOpen(false);
  });
}

const header = document.querySelector(".header");
if (header) {
  const onScroll = () => {
    header.classList.toggle("header-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

const filterButtons = document.querySelectorAll("[data-filter]");
const articleCards = document.querySelectorAll(".article-card");

function applyFilter(filter) {
  filterButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.filter === filter);
  });
  articleCards.forEach((card) => {
    const match = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !match);
  });
  const iphoneNote = document.getElementById("iphone-note");
  if (iphoneNote) {
    iphoneNote.hidden = filter !== "iphone";
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

document.querySelectorAll("[data-filter-trigger]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const filter = link.dataset.filterTrigger;
    if (filter) {
      applyFilter(filter);
      const articles = document.getElementById("articles");
      if (articles) articles.scrollIntoView({ behavior: "smooth" });
    }
  });
});

articleCards.forEach((card) => {
  const label = card.dataset.name || "article";
  const waBtn = card.querySelector("[data-whatsapp-product]");
  if (waBtn && window.boutiqueWhatsAppLink) {
    waBtn.href = window.boutiqueWhatsAppLink(label);
  }

  const media = card.querySelector(".article-media");
  if (!media) return;

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover) {
    media.addEventListener("mouseenter", () => card.classList.add("is-active"));
    media.addEventListener("mouseleave", () => card.classList.remove("is-active"));
  } else {
    media.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const willOpen = !card.classList.contains("is-active");
      articleCards.forEach((c) => c.classList.remove("is-active"));
      if (willOpen) card.classList.add("is-active");
    });
  }
});

document.addEventListener("touchstart", (e) => {
  if (!e.target.closest(".article-card")) {
    articleCards.forEach((c) => c.classList.remove("is-active"));
  }
});

const revealTargets = document.querySelectorAll(
  ".reveal, .stat-card, .collection-card, .feature-box, .article-card, .blog-card"
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

revealTargets.forEach((el) => revealObserver.observe(el));

const floatingHint = document.getElementById("floating-hint");
const floatingHintClose = document.getElementById("floating-hint-close");

function showFloatingHint() {
  if (!floatingHint) return;
  floatingHint.hidden = false;
  floatingHint.classList.remove("is-hidden");
}

function hideFloatingHint() {
  if (!floatingHint) return;
  floatingHint.classList.add("is-hidden");
  setTimeout(() => {
    floatingHint.hidden = true;
  }, 300);
}

if (floatingHintClose) {
  floatingHintClose.addEventListener("click", hideFloatingHint);
}

if (floatingHint) {
  setTimeout(showFloatingHint, 1200);
}

const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
  const toggle = () => {
    backToTopBtn.classList.toggle("visible", window.scrollY > 400);
  };
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
