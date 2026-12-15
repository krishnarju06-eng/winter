/**
 * Krishna Raju — Personal Portfolio Vanilla JavaScript
 * Handles dark/light theme, responsive menu, smooth scrolling, scrollspy,
 * scroll reveal animations, interactive skill & interest cards, modals,
 * back-to-top button, and static mailto contact form.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "krishnaraju-portfolio-theme";
  const CONTACT_EMAIL = "krishnaraju.contact@example.com";

  // DOM References
  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const backToTopBtn = document.getElementById("back-to-top");

  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const skillGroups = Array.from(document.querySelectorAll(".skills-group"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));
  const inspectorCategory = document.getElementById("inspector-category");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorDesc = document.getElementById("inspector-desc");
  const inspectorTag = document.getElementById("inspector-tag");

  const interestCards = Array.from(document.querySelectorAll(".interest-card"));

  const modal = document.getElementById("preview-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalCloseBtn = document.getElementById("modal-close");

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const currentYearEl = document.getElementById("current-year");

  /* ========================================================================
     1. Dark / Light Theme Toggle
     ======================================================================== */
  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted file:// contexts
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", resolved);
    if (themeToggle) {
      const label = resolved === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  }

  applyTheme(getStoredTheme() || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  /* ========================================================================
     2. Responsive Hamburger Navigation Menu
     ======================================================================== */
  function setMenuOpen(isOpen) {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ========================================================================
     3. Smooth Scrolling for Navigation & CTA Links
     ======================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || anchor.classList.contains("demo-trigger")) {
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      setMenuOpen(false);

      const headerOffset = header ? header.offsetHeight + 12 : 84;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    });
  });

  /* ========================================================================
     4. Scrollspy Active Nav Highlighting & Back-to-Top Button
     ======================================================================== */
  function updateScrollState() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 16);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 360);
    }

    const offset = (header ? header.offsetHeight : 74) + 90;
    let activeId = sections[0] ? sections[0].id : "home";

    for (const section of sections) {
      if (scrollY + offset >= section.offsetTop) {
        activeId = section.id;
      }
    }

    if (
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40 &&
      sections.length
    ) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const targetHref = link.getAttribute("href");
      const matchesSection = targetHref === `#${activeId}`;
      link.classList.toggle("active", matchesSection);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ========================================================================
     5. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("in-view"));
  }

  /* ========================================================================
     6. Interactive Technical Skills Cards & Category Filtering
     ======================================================================== */
  function selectSkillCard(card) {
    skillCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    const name = card.getAttribute("data-skill") || "";
    const tag = card.getAttribute("data-tag") || "";
    const detail = card.getAttribute("data-detail") || "";
    const category = card.getAttribute("data-category") || "Skill";

    if (inspectorCategory) inspectorCategory.textContent = category;
    if (inspectorTitle) inspectorTitle.textContent = name;
    if (inspectorDesc) inspectorDesc.textContent = detail;
    if (inspectorTag) inspectorTag.textContent = tag;
  }

  skillCards.forEach((card) => {
    card.addEventListener("click", () => selectSkillCard(card));
  });

  if (skillCards.length > 0) {
    const defaultCard =
      skillCards.find((card) => card.getAttribute("data-skill") === "Python") || skillCards[0];
    selectSkillCard(defaultCard);
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter") || "all";

      filterTabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      skillGroups.forEach((group) => {
        const groupName = group.getAttribute("data-group");
        const shouldShow = filter === "all" || filter === groupName;
        group.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow) {
          group.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
        }
      });
    });
  });

  /* ========================================================================
     7. Interactive Interest Cards
     ======================================================================== */
  interestCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasActive = card.classList.contains("active");
      interestCards.forEach((item) => item.classList.remove("active"));
      if (!wasActive) {
        card.classList.add("active");
      }
    });
  });

  /* ========================================================================
     8. Interactive Modals (Project Live Demos & Certifications)
     ======================================================================== */
  let lastFocusedElement = null;

  function openModal({ kicker, title, bodyHtml, footerHtml }) {
    if (!modal || !modalKicker || !modalTitle || !modalBody || !modalFooter) return;
    lastFocusedElement = document.activeElement;

    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFooter.innerHTML = footerHtml;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  const projectDemos = {
    sentiment: {
      title: "Sentiment Analysis of Product Reviews",
      repo: "https://github.com/krishnaraju-dev/sentiment-analysis-product-reviews",
      summary:
        "Interactive front-end preview of how customer reviews are preprocessed and classified into Positive or Negative sentiment (built with Python, Flask, Pandas, Scikit-learn, and NLTK).",
      setupHtml: `
        <div class="modal-demo-box">
          <label for="demo-review-input" style="display:block;font-weight:600;margin-bottom:0.5rem;">Test a sample product review:</label>
          <textarea id="demo-review-input" rows="3" style="width:100%;padding:0.7rem;border-radius:8px;border:1px solid var(--border);background:var(--input-bg);margin-bottom:0.75rem;">Great quality and super responsive! Very satisfied with this purchase.</textarea>
          <button type="button" class="btn btn-sm btn-primary" id="run-sentiment-btn">Classify Sentiment</button>
          <p id="sentiment-result" style="margin-top:0.75rem;font-weight:600;"></p>
        </div>
      `,
      onMount() {
        const btn = document.getElementById("run-sentiment-btn");
        const input = document.getElementById("demo-review-input");
        const output = document.getElementById("sentiment-result");
        if (!btn || !input || !output) return;

        const analyze = () => {
          const text = input.value.toLowerCase();
          const positiveWords = ["great", "good", "fast", "worth", "love", "excellent", "amazing", "best", "satisfied", "happy"];
          const negativeWords = ["bad", "slow", "broken", "poor", "worst", "terrible", "waste", "late", "disappointed"];
          let score = 0;
          positiveWords.forEach((w) => {
            if (text.includes(w)) score += 1;
          });
          negativeWords.forEach((w) => {
            if (text.includes(w)) score -= 1;
          });

          if (score >= 0) {
            output.textContent = "Classification: Positive Sentiment";
            output.style.color = "#10b981";
          } else {
            output.textContent = "Classification: Negative Sentiment";
            output.style.color = "#f43f5e";
          }
        };

        btn.addEventListener("click", analyze);
        analyze();
      },
    },
    social: {
      title: "SocialHub – Social Media Website",
      repo: "https://github.com/krishnaraju-dev/socialhub-website",
      summary:
        "Interactive preview of the SocialHub Instagram-inspired UI featuring user posts, likes, and comments using HTML, CSS, and JavaScript.",
      setupHtml: `
        <div class="modal-demo-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;">
            <strong>@krishnaraju.dev</strong>
            <span style="font-size:0.8rem;color:var(--text-muted);">SocialHub Feed</span>
          </div>
          <p style="margin-bottom:0.85rem;">Exploring responsive card layouts, likes, and interactive comments for SocialHub!</p>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;margin-bottom:0.85rem;">
            <button type="button" class="btn btn-sm btn-outline" id="demo-like-btn">Like (32)</button>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <input type="text" id="demo-comment-input" placeholder="Add a comment..." style="flex:1;padding:0.5rem 0.7rem;border-radius:8px;border:1px solid var(--border);background:var(--input-bg);">
            <button type="button" class="btn btn-sm btn-primary" id="demo-comment-btn">Post</button>
          </div>
          <ul id="demo-comment-list" style="margin-top:0.75rem;display:grid;gap:0.35rem;font-size:0.88rem;"></ul>
        </div>
      `,
      onMount() {
        const likeBtn = document.getElementById("demo-like-btn");
        const commentInput = document.getElementById("demo-comment-input");
        const commentBtn = document.getElementById("demo-comment-btn");
        const commentList = document.getElementById("demo-comment-list");
        let liked = false;
        let likes = 32;

        if (likeBtn) {
          likeBtn.addEventListener("click", () => {
            liked = !liked;
            likes += liked ? 1 : -1;
            likeBtn.textContent = liked ? `Liked (${likes})` : `Like (${likes})`;
          });
        }

        if (commentBtn && commentInput && commentList) {
          const addComment = () => {
            const val = commentInput.value.trim();
            if (!val) return;
            const li = document.createElement("li");
            const strong = document.createElement("strong");
            strong.textContent = "Visitor: ";
            li.appendChild(strong);
            li.appendChild(document.createTextNode(val));
            commentList.appendChild(li);
            commentInput.value = "";
          };

          commentBtn.addEventListener("click", addComment);
          commentInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addComment();
            }
          });
        }
      },
    },
    ml: {
      title: "Machine Learning Projects",
      repo: "https://github.com/krishnaraju-dev/machine-learning-projects",
      summary:
        "Interactive overview of classification, regression, clustering, and exploratory data analysis notebooks built with Python, NumPy, Pandas, Matplotlib, and Scikit-learn.",
      setupHtml: `
        <div class="modal-demo-box">
          <label for="ml-model-select" style="display:block;font-weight:600;margin-bottom:0.5rem;">Select experiment track:</label>
          <select id="ml-model-select" style="width:100%;padding:0.6rem;border-radius:8px;border:1px solid var(--border);background:var(--input-bg);color:var(--text-primary);margin-bottom:0.85rem;">
            <option value="classification">Classification Workflows (Scikit-learn)</option>
            <option value="regression">Regression Modeling (Pandas &amp; NumPy)</option>
            <option value="clustering">Clustering &amp; Data Analysis (Matplotlib)</option>
          </select>
          <p id="ml-model-info" style="font-size:0.9rem;color:var(--text-secondary);"></p>
        </div>
      `,
      onMount() {
        const select = document.getElementById("ml-model-select");
        const info = document.getElementById("ml-model-info");
        if (!select || !info) return;

        const descriptions = {
          classification:
            "Data preprocessing, feature scaling, and supervised classification evaluated with confusion matrices and precision/recall.",
          regression:
            "Handling continuous targets, correlation analysis in Pandas, and regression model evaluation.",
          clustering:
            "Unsupervised grouping and visual exploratory data analysis using Matplotlib plots.",
        };

        const update = () => {
          info.textContent = descriptions[select.value] || "";
        };

        select.addEventListener("change", update);
        update();
      },
    },
  };

  document.querySelectorAll(".demo-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const key = trigger.getAttribute("data-project");
      const demo = projectDemos[key];
      if (!demo) return;

      openModal({
        kicker: "Interactive Live Demo",
        title: demo.title,
        bodyHtml: `<p>${demo.summary}</p>${demo.setupHtml}`,
        footerHtml: `
          <a href="${demo.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">GitHub Repo</a>
          <button type="button" class="btn btn-sm btn-primary" id="modal-done-btn">Close</button>
        `,
      });

      const doneBtn = document.getElementById("modal-done-btn");
      if (doneBtn) doneBtn.addEventListener("click", closeModal);
      if (typeof demo.onMount === "function") demo.onMount();
    });
  });

  // Certifications Details Modal
  document.querySelectorAll(".cert-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const certTitle = btn.getAttribute("data-cert-title") || "";
      const certOrg = btn.getAttribute("data-cert-org") || "";
      const certDetail = btn.getAttribute("data-cert-detail") || "";

      openModal({
        kicker: "Certification & Achievement",
        title: certTitle,
        bodyHtml: `
          <div class="modal-cert-frame">
            <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-cyan);margin-bottom:0.5rem;">VERIFIED CREDENTIAL</p>
            <h4 style="font-size:1.22rem;margin-bottom:0.45rem;">${certTitle}</h4>
            <p style="margin-bottom:0.35rem;">Awarded to <strong>Krishna Raju</strong></p>
            <p style="font-size:0.92rem;color:var(--text-secondary);margin-bottom:0.35rem;">Issued by ${certOrg}</p>
            <p style="font-size:0.9rem;color:#fbbf24;font-weight:600;">${certDetail}</p>
          </div>
        `,
        footerHtml: `<button type="button" class="btn btn-sm btn-primary" id="modal-done-btn">Close</button>`,
      });

      const doneBtn = document.getElementById("modal-done-btn");
      if (doneBtn) doneBtn.addEventListener("click", closeModal);
    });
  });

  /* ========================================================================
     9. Static Contact Form (mailto:)
     ======================================================================== */
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const subject = subjectInput ? subjectInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback is-error";
        formFeedback.textContent = "Please complete your name, email, subject, and message.";
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback is-error";
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        message,
      ].join("\n");

      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines)}`;

      formFeedback.hidden = false;
      formFeedback.className = "form-feedback";
      formFeedback.innerHTML = `
        <strong>Email draft ready!</strong> Since this is a static portfolio, use the button below
        to open your email client with the message pre-filled.
        <div class="feedback-actions">
          <a href="${mailtoHref}" class="btn btn-sm btn-primary">Open Email Client</a>
          <button type="button" class="btn btn-sm btn-outline" id="copy-email-btn">Copy Email Address</button>
        </div>
      `;

      const copyBtn = document.getElementById("copy-email-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(CONTACT_EMAIL).then(() => {
              copyBtn.textContent = "Copied!";
            }).catch(() => {
              copyBtn.textContent = CONTACT_EMAIL;
            });
          } else {
            copyBtn.textContent = CONTACT_EMAIL;
          }
        });
      }

      window.location.href = mailtoHref;
    });
  }

  /* ========================================================================
     10. Footer Year
     ======================================================================== */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
