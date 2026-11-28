(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  document.documentElement.classList.add("js-enabled");

  function resolveValue(path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), data);
  }

  function hydrateBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const value = resolveValue(el.getAttribute("data-bind"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const value = resolveValue(el.getAttribute("data-bind-href"));
      if (typeof value === "string" && value) {
        el.setAttribute("href", value);
      }
    });

    const initialsEl = document.querySelector(".brand-mark");
    if (initialsEl && data.profile.initials) {
      initialsEl.textContent = data.profile.initials;
    }

    const resumeUrl =
      data.profile.resumePdfUrl && data.profile.resumePdfUrl.trim()
        ? data.profile.resumePdfUrl.trim()
        : data.profile.resumeFallbackUrl || "resume.html";

    const isPdf = /\.pdf($|\?)/i.test(resumeUrl);
    document.querySelectorAll("[data-resume-link]").forEach((link) => {
      link.setAttribute("href", resumeUrl);
      if (isPdf) {
        link.setAttribute("download", "");
        link.removeAttribute("target");
      } else {
        link.removeAttribute("download");
      }
    });

    const emailBtn = document.getElementById("contact-email-btn");
    if (emailBtn && data.profile.email) {
      emailBtn.setAttribute("href", `mailto:${data.profile.email}`);
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && data.profile.email) {
      copyBtn.setAttribute("data-copy-email", data.profile.email);
    }

    const snapshotList = document.getElementById("hero-snapshot-list");
    if (snapshotList && Array.isArray(data.profile.snapshot)) {
      const items = data.profile.snapshot.map((entry) => {
        const wrap = createEl("div", "snapshot-item");
        wrap.append(createEl("dt", "", entry.label), createEl("dd", "", entry.value));
        return wrap;
      });

      const linksItem = createEl("div", "snapshot-item");
      const linksDd = createEl("dd", "snapshot-links");
      const gh = createEl("a", "", "GitHub");
      gh.setAttribute("href", data.profile.githubUrl);
      gh.setAttribute("target", "_blank");
      gh.setAttribute("rel", "noopener noreferrer");

      const li = createEl("a", "", "LinkedIn");
      li.setAttribute("href", data.profile.linkedinUrl);
      li.setAttribute("target", "_blank");
      li.setAttribute("rel", "noopener noreferrer");

      const contactLink = createEl("a", "", "Contact");
      contactLink.setAttribute("href", "#contact");

      linksDd.append(
        gh,
        createEl("span", "sep", "/"),
        li,
        createEl("span", "sep", "/"),
        contactLink
      );
      linksDd.querySelectorAll(".sep").forEach((s) => s.setAttribute("aria-hidden", "true"));
      linksItem.append(createEl("dt", "", "Links"), linksDd);

      snapshotList.replaceChildren(...items, linksItem);
    }
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderAbout() {
    const proseContainer = document.getElementById("about-paragraphs");
    const highlightsContainer = document.getElementById("about-highlights");

    if (proseContainer && Array.isArray(data.about.paragraphs)) {
      proseContainer.replaceChildren(
        ...data.about.paragraphs.map((text) => createEl("p", "", text))
      );
    }

    if (highlightsContainer && Array.isArray(data.about.highlights)) {
      highlightsContainer.replaceChildren(
        ...data.about.highlights.map((item) => {
          const card = createEl("div", "highlight-card");
          card.append(
            createEl("p", "highlight-label", item.label),
            createEl("p", "highlight-value", item.value),
            createEl("p", "highlight-detail", item.detail)
          );
          return card;
        })
      );
    }
  }

  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container || !Array.isArray(data.skillGroups)) return;

    const cards = data.skillGroups.map((group) => {
      const card = createEl("article", "skill-card");
      const title = createEl("h3", "skill-card-title", group.category);
      const list = createEl("ul", "pill-list");

      group.items.forEach((skill) => {
        list.appendChild(createEl("li", "pill", skill));
      });

      card.append(title, list);
      return card;
    });

    container.replaceChildren(...cards);
  }

  function renderExperience() {
    const container = document.getElementById("experience-list");
    if (!container || !Array.isArray(data.experience)) return;

    const cards = data.experience.map((job) => {
      const card = createEl("article", "experience-card");
      const top = createEl("div", "experience-top");

      const headingGroup = createEl("div");
      const orgText = job.workMode ? `${job.organization} (${job.workMode})` : job.organization;
      headingGroup.append(
        createEl("h3", "experience-role", job.role),
        createEl("p", "experience-org", orgText)
      );

      const meta = createEl("span", "experience-meta", job.dates);
      top.append(headingGroup, meta);

      const bullets = createEl("ul", "bullet-list");
      job.responsibilities.forEach((line) => {
        bullets.appendChild(createEl("li", "", line));
      });

      card.append(top, bullets);
      return card;
    });

    container.replaceChildren(...cards);
  }

  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (!container || !Array.isArray(data.projects)) return;

    const cards = data.projects.map((project) => {
      const card = createEl("article", "project-card");

      const header = createEl("div", "project-header");
      const titleWrap = createEl("div");
      titleWrap.append(
        createEl("h3", "project-title", project.title),
        createEl("p", "project-subtitle", project.subtitle)
      );
      header.appendChild(titleWrap);

      const toolsList = createEl("ul", "project-tools");
      toolsList.setAttribute("aria-label", `${project.title} technologies`);
      project.tools.forEach((tool) => {
        toolsList.appendChild(createEl("li", "tool-tag", tool));
      });

      const bullets = createEl("ul", "bullet-list");
      project.bullets.forEach((bullet) => {
        bullets.appendChild(createEl("li", "", bullet));
      });

      card.append(header, toolsList, bullets);

      if (Array.isArray(project.links) && project.links.length > 0) {
        const footer = createEl("div", "project-footer");
        project.links.forEach((linkInfo) => {
          const anchor = createEl("a", "btn btn-sm btn-sage-outline");
          anchor.setAttribute("href", linkInfo.url);
          anchor.setAttribute("target", "_blank");
          anchor.setAttribute("rel", "noopener noreferrer");
          anchor.textContent = `${linkInfo.label} ↗`;
          footer.appendChild(anchor);
        });
        card.appendChild(footer);
      }

      return card;
    });

    container.replaceChildren(...cards);
  }

  function renderEducationAndCertifications() {
    const eduContainer = document.getElementById("education-list");
    const certContainer = document.getElementById("certifications-list");

    if (eduContainer && Array.isArray(data.education)) {
      const eduCards = data.education.map((edu) => {
        const card = createEl("article", "education-card");
        card.append(
          createEl("h4", "education-degree", edu.degree),
          createEl("p", "education-school", edu.institution)
        );
        if (edu.detail && edu.detail.trim()) {
          card.appendChild(createEl("span", "education-detail", edu.detail));
        }
        return card;
      });
      eduContainer.replaceChildren(...eduCards);
    }

    if (certContainer && Array.isArray(data.certifications)) {
      const certItems = data.certifications.map((cert) => {
        const item = createEl("li", "cert-item");
        item.append(
          createEl("span", "cert-issuer", cert.issuer),
          createEl("span", "cert-title", cert.title)
        );
        return item;
      });
      certContainer.replaceChildren(...certItems);
    }
  }

  function renderContactDetails() {
    const container = document.getElementById("contact-details");
    if (!container) return;

    const p = data.profile;
    const rows = [
      {
        label: "Email",
        text: p.email,
        href: `mailto:${p.email}`,
        external: false
      },
      {
        label: "Phone",
        text: p.phone,
        href: p.phoneHref,
        external: false
      },
      {
        label: "Location",
        text: p.location,
        href: null,
        external: false
      },
      {
        label: "LinkedIn",
        text: p.linkedinLabel,
        href: p.linkedinUrl,
        external: true
      },
      {
        label: "GitHub",
        text: p.githubLabel,
        href: p.githubUrl,
        external: true
      }
    ];

    const nodes = rows
      .filter((row) => row.text && row.text.trim())
      .map((row) => {
        const wrapper = createEl("div", "contact-row");
        const dt = createEl("dt", "", row.label);
        const dd = createEl("dd");

        if (row.href) {
          const anchor = createEl("a", "", row.text);
          anchor.setAttribute("href", row.href);
          if (row.external) {
            anchor.setAttribute("target", "_blank");
            anchor.setAttribute("rel", "noopener noreferrer");
          }
          dd.appendChild(anchor);
        } else {
          dd.textContent = row.text;
        }

        wrapper.append(dt, dd);
        return wrapper;
      });

    container.replaceChildren(...nodes);
  }

  function setupNavigation() {
    const header = document.querySelector("[data-header]");
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const mobileNav = document.querySelector("[data-mobile-nav]");

    function setMenuOpen(isOpen) {
      if (!menuToggle || !mobileNav) return;
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      mobileNav.hidden = !isOpen;
    }

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!expanded);
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active section indicator on desktop nav
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
    const sectionMap = navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        if (!id || !id.startsWith("#")) return null;
        const section = document.querySelector(id);
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sectionMap.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((l) => l.classList.remove("is-active"));
            const active = sectionMap.find((item) => item.section === entry.target);
            if (active) active.link.classList.add("is-active");
          });
        },
        {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0
        }
      );

      sectionMap.forEach((item) => navObserver.observe(item.section));
    }
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (targets.length === 0) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const statusEl = document.getElementById("copy-status");
    if (!copyBtn || !statusEl) return;

    let timerId = null;

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-copy-email") || data.profile.email;
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          tempInput.remove();
        }
        statusEl.textContent = `Copied ${email}`;
      } catch (_err) {
        statusEl.textContent = email;
      }

      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => {
        statusEl.textContent = "";
      }, 3200);
    });
  }

  hydrateBindings();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducationAndCertifications();
  renderContactDetails();
  setupNavigation();
  setupScrollReveal();
  setupCopyEmail();
})();
