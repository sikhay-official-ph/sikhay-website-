/* =====================================================================
   SIKHAY — Interactive Behavior (Vanilla JS, Safe DOM Rendering)
===================================================================== */

const GOOGLE_SHEETS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxXSqHSC0X58JCuu68KFl7VGGF8DRXoktm1hUz6Zqqg02EIT7NCse49RmwxUMJt2NeAWQ/exec";
const OFFICIAL_EMAIL = "sikhay.official.ph@gmail.com";
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

const GRADE_OR_ROLE_OPTIONS = [
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Other Secondary Learner",
  "College Student / Mentor",
  "Educator / Partner",
];

const INTEREST_OPTIONS = [
  "SIKAPP — Academic Pathways Program",
  "SIKAT — Research & Inquiry",
  "Siyentipikong Pilipino (Branch)",
  "SIKHAY Tanglaw (Branch)",
  "SIKHAY M.U.N.A. (Branch)",
  "Undecided / Exploring All",
];

const PILLAR_DATA = {
  knowledge: {
    index: "Pillar 01 · Kaalaman (Knowledge)",
    title: "Siyentipikong Pilipino",
    subtitle: "Branch 1 · Science, research, and evidence-based inquiry",
    description:
      "The pursuit of truth through science, research, evidence-based inquiry, and intellectual development across five permanent fields.",
    points: [
      "Medical and Health Sciences",
      "Biological and Natural Sciences",
      "Behavioral Science and Neuroscience",
      "Physical and Applied Sciences",
      "Scientific Research and Knowledge Development",
    ],
    interest: "Siyentipikong Pilipino (Branch)",
  },
  creativity: {
    index: "Pillar 02 · Kalikhaan (Creativity)",
    title: "SIKHAY Tanglaw",
    subtitle: "Branch 2 · Light, guidance, artistic expression, and cultural preservation",
    description:
      "The expression of identity, imagination, artistic craft, and Filipino cultural heritage—featuring named concentrations Siphayo (non-clinical creative expression; no therapy or clinical diagnosis), Marahuyo, and Alpas.",
    points: [
      "Fine and Visual Arts",
      "Literary and Language Arts",
      "Performing Arts",
      "Architecture and Spatial Design",
      "Design and Creative Media",
      "Cultural and Heritage Studies",
    ],
    interest: "SIKHAY Tanglaw (Branch)",
  },
  humanity: {
    index: "Pillar 03 · Kaisahan (Humanity & Unity)",
    title: "SIKHAY M.U.N.A. — MUNdo NAtin",
    subtitle: "Branch 3 · Stylized wordplay on Mundo Natin (“Our World”)",
    description:
      "Compassion, coexistence, civic responsibility, and collective solidarity (pakikipagkapwa) across five community-centered fields.",
    points: [
      "Humanities and Cultural Understanding",
      "Social Sciences and Community Studies",
      "Humanitarian and Community Service",
      "Leadership, Civic Engagement, and Advocacy",
      "Community Development and Social Empowerment",
    ],
    interest: "SIKHAY M.U.N.A. (Branch)",
  },
};

function cleanText(value, maxLen) {
  return String(value || "").replace(CONTROL_CHARS_RE, "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function cleanMultiline(value, maxLen) {
  return String(value || "").replace(CONTROL_CHARS_RE, "").replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

function sanitizeForSheet(value) {
  return value && FORMULA_PREFIX_RE.test(value) ? `'${value}` : value;
}

function normalizeOptionalUrl(raw) {
  const cleaned = cleanText(raw, 300);
  if (!cleaned) return "";
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned) && !/^https?:\/\//i.test(cleaned)) {
    return null;
  }
  const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (!parsed.hostname.includes(".")) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function el(tag, attrs = {}, text = "") {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "className") node.className = v;
    else node.setAttribute(k, String(v));
  });
  if (text) node.textContent = text;
  return node;
}

function getCooldownRemaining(key, cooldownMs) {
  try {
    const last = Number(sessionStorage.getItem(`sikhay_rl_${key}`) || "0");
    if (!Number.isFinite(last)) return 0;
    return Math.max(0, cooldownMs - (Date.now() - last));
  } catch {
    return 0;
  }
}

function markSubmitted(key) {
  try {
    sessionStorage.setItem(`sikhay_rl_${key}`, String(Date.now()));
  } catch {
    // Ignore storage unavailability
  }
}

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky glassmorphism navbar transition */
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = ["about", "pillars", "initiatives", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 48);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-parallax]").forEach((node) => {
        const rate = parseFloat(node.dataset.parallax || "0.2");
        node.style.transform = `translate3d(0, ${Math.min(y * rate, 140)}px, 0) scale(1.06)`;
      });
    }

    let activeId = "";
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 120) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile drawer navigation */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const setDrawerOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });
    mobileDrawer.querySelectorAll("a, button").forEach((node) => {
      node.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* 3. Loom-paced scroll reveals + curtain image wipe */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((node) => observer.observe(node));
  } else {
    revealEls.forEach((node) => node.classList.add("is-visible"));
  }

  /* 4. Filter tabs for Initiatives */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const groups = document.querySelectorAll("[data-group]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      groups.forEach((grp) => {
        grp.classList.toggle("is-hidden", !(target === "all" || grp.dataset.group === target));
      });
    });
  });

  /* 5. Safe DOM-based Modal (zero innerHTML sinks) */
  const backdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const openModalNodes = (nodes) => {
    if (!backdrop || !modalBody) return;
    modalBody.replaceChildren(...nodes);
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const renderSuccessState = () => {
    const eyebrow = el("p", { className: "eyebrow" }, "Received");
    const title = el("h3", { id: "modalTitle" }, "Salamat!");
    const body = el("p");
    body.append(
      "Your expression of interest has been woven into our community. Our Learner Affairs team will review your submission and reach out via email or Messenger with details for your program orientation. For urgent inquiries, feel free to write to us at ",
      el("a", { href: `mailto:${OFFICIAL_EMAIL}`, className: "inline-email-link" }, OFFICIAL_EMAIL),
      "."
    );
    const doneBtn = el("button", { type: "button", className: "btn-primary" }, "Return to Page");
    doneBtn.addEventListener("click", closeModal);
    openModalNodes([eyebrow, title, body, doneBtn]);
  };

  const openJoinModal = (preselect = INTEREST_OPTIONS[0]) => {
    const eyebrow = el("p", { className: "eyebrow" }, "SIKHAY · Connect & Participate");
    const heading = el("h3", { id: "modalTitle" });
    heading.append("Join the ", el("em", {}, "journey."));
    const intro = el(
      "p",
      { className: "muted" },
      "Whether you are a learner, educator, researcher, artist, or community advocate, tell us how you would like to engage with SIKHAY."
    );

    const form = el("form", { className: "modal-form", novalidate: "true" });

    // Honeypot field
    const hpInput = el("input", {
      type: "text",
      className: "hp-field",
      tabindex: "-1",
      autocomplete: "off",
      "aria-hidden": "true",
    });

    const nameWrap = el("div");
    const nameInput = el("input", { id: "jName", type: "text", maxlength: "120", placeholder: "Juan dela Cruz", required: "true" });
    nameWrap.append(el("label", { for: "jName" }, "Full Name *"), nameInput);

    const emailWrap = el("div");
    const emailInput = el("input", { id: "jEmail", type: "email", maxlength: "254", placeholder: "you@example.org", required: "true" });
    emailWrap.append(el("label", { for: "jEmail" }, "Email Address *"), emailInput);

    const roleWrap = el("div");
    const roleSelect = el("select", { id: "jRole" });
    GRADE_OR_ROLE_OPTIONS.forEach((opt) => roleSelect.append(el("option", { value: opt }, opt)));
    roleWrap.append(el("label", { for: "jRole" }, "Current Grade Level or Role"), roleSelect);

    const socialWrap = el("div");
    const socialInput = el("input", {
      id: "jSocial",
      type: "url",
      maxlength: "300",
      placeholder: "https://www.facebook.com/your.profile",
    });
    socialWrap.append(el("label", { for: "jSocial" }, "Facebook / Messenger Profile Link (Optional)"), socialInput);

    const interestWrap = el("div");
    const interestSelect = el("select", { id: "jInterest" });
    INTEREST_OPTIONS.forEach((opt) => interestSelect.append(el("option", { value: opt }, opt)));
    if (INTEREST_OPTIONS.includes(preselect)) interestSelect.value = preselect;
    interestWrap.append(el("label", { for: "jInterest" }, "Branch or Program of Interest"), interestSelect);

    const msgWrap = el("div");
    const msgInput = el("textarea", {
      id: "jMessage",
      rows: "3",
      maxlength: "1500",
      placeholder: "Share what you hope to learn, create, or contribute.",
    });
    msgWrap.append(el("label", { for: "jMessage" }, "Tell us about your curiosity or goals"), msgInput);

    const feedback = el("p", { className: "form-feedback", role: "alert" });
    feedback.style.color = "#8B1E24";
    feedback.style.margin = "0";

    const submitBtn = el("button", { type: "submit", className: "btn-primary" }, "Send Inquiry");

    form.append(hpInput, nameWrap, emailWrap, roleWrap, socialWrap, interestWrap, msgWrap, feedback, submitBtn);

    let submitting = false;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitting) return;

      if (hpInput.value.trim() !== "") {
        renderSuccessState();
        return;
      }

      const cooldown = getCooldownRemaining("join_form", 30000);
      if (cooldown > 0) {
        feedback.textContent = `Please wait ${Math.ceil(cooldown / 1000)} seconds before submitting again.`;
        return;
      }

      const fullName = cleanText(nameInput.value, 120);
      const email = cleanText(emailInput.value, 254).toLowerCase();
      const gradeOrRole = GRADE_OR_ROLE_OPTIONS.includes(roleSelect.value) ? roleSelect.value : GRADE_OR_ROLE_OPTIONS[0];
      const interest = INTEREST_OPTIONS.includes(interestSelect.value) ? interestSelect.value : INTEREST_OPTIONS[5];
      const message = cleanMultiline(msgInput.value, 1500);

      if (!fullName) {
        feedback.textContent = "Please enter your full name.";
        return;
      }
      if (email.length > 254 || !EMAIL_RE.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        return;
      }

      const socialLink = normalizeOptionalUrl(socialInput.value);
      if (socialLink === null) {
        feedback.textContent = "Please enter a valid Facebook or Messenger URL (or leave it blank).";
        return;
      }

      feedback.textContent = "";
      submitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      const payload = {
        fullName: sanitizeForSheet(fullName),
        email: sanitizeForSheet(email),
        gradeOrRole: sanitizeForSheet(gradeOrRole),
        socialLink: sanitizeForSheet(socialLink),
        interest: sanitizeForSheet(interest),
        message: sanitizeForSheet(message),
      };

      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 15000);

      try {
        await fetch(GOOGLE_SHEETS_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        markSubmitted("join_form");
        renderSuccessState();
      } catch {
        feedback.textContent = `Could not submit right now. Please try again or email ${OFFICIAL_EMAIL}.`;
      } finally {
        window.clearTimeout(timer);
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Inquiry";
      }
    });

    openModalNodes([eyebrow, heading, intro, form]);
  };

  document.querySelectorAll("[data-pillar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PILLAR_DATA[btn.dataset.pillar];
      if (!p) return;
      const list = el("ul");
      p.points.forEach((pt) => list.append(el("li", {}, pt)));
      const joinBtn = el("button", { type: "button", className: "btn-primary" }, "Explore Branch ↗");
      joinBtn.addEventListener("click", () => openJoinModal(p.interest));
      openModalNodes([
        el("p", { className: "eyebrow" }, p.index),
        el("h3", { id: "modalTitle" }, p.title),
        el("p", { className: "modal-sub" }, p.subtitle),
        el("p", {}, p.description),
        list,
        joinBtn,
      ]);
    });
  });

  document.querySelectorAll("[data-open-join]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openJoinModal(btn.dataset.openJoin || INTEREST_OPTIONS[0]);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* 6. Footer newsletter sign-up (no PII persisted in localStorage) */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterHp = document.getElementById("newsletterHp");
  const newsletterFeedback = document.getElementById("newsletterFeedback");

  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (newsletterHp && newsletterHp.value.trim() !== "") {
      newsletterEmail.value = "";
      newsletterFeedback.textContent = "Thank you for subscribing to SIKHAY dispatches.";
      return;
    }
    const cooldown = getCooldownRemaining("newsletter", 20000);
    if (cooldown > 0) {
      newsletterFeedback.style.color = "#F0A39A";
      newsletterFeedback.textContent = "Please wait a moment before submitting again.";
      return;
    }
    const email = cleanText(newsletterEmail.value, 254).toLowerCase();
    if (!EMAIL_RE.test(email)) {
      newsletterFeedback.style.color = "#F0A39A";
      newsletterFeedback.textContent = "Please enter a valid email address.";
      return;
    }
    markSubmitted("newsletter");
    newsletterEmail.value = "";
    newsletterFeedback.style.color = "#D4B474";
    newsletterFeedback.textContent = `Thank you. For direct dispatches, email ${OFFICIAL_EMAIL}.`;
  });
});
