(function () {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  const initials = (name) => name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  // ----- Panelists -----
  const list = document.getElementById("panelist-list");
  if (list && typeof PANELISTS !== "undefined" && Array.isArray(PANELISTS)) {
    const card = (p) => {
      const nameHtml = p.url
        ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a>`
        : `<span class="pending" title="Website coming soon">${esc(p.name)}</span>`;
      const years = (p.years || []).map((y) => `<span class="year-tag">SDCC ${esc(y)}</span>`).join("");
      return `
        <li class="panelist-card">
          ${p.photo
            ? `<img class="panelist-photo" src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" loading="lazy" width="480" height="617">`
            : `<div class="panelist-avatar" aria-hidden="true">${esc(initials(p.name))}</div>`}
          <div>
            <h4 class="panelist-name">${nameHtml}</h4>
            <p class="panelist-style">${esc(p.style || "")}</p>
            <p class="panelist-role">${esc(p.role || "")}</p>
            <div class="panelist-years">${years}</div>
          </div>
        </li>`;
    };

    const groups = (typeof PANELIST_GROUPS !== "undefined" && Array.isArray(PANELIST_GROUPS))
      ? PANELIST_GROUPS
      : [{ key: "", title: "", blurb: "" }];

    list.innerHTML = groups.map((g) => {
      const members = PANELISTS.filter((p) => (p.group || "") === g.key);
      if (!members.length) return "";
      const head = g.title
        ? `<div class="panelist-group-head">
             <h3 class="panelist-group-title">${esc(g.title)}</h3>
             <p class="panelist-group-blurb">${esc(g.blurb || "")}</p>
           </div>`
        : "";
      return `
        <section class="panelist-group ${esc(g.key)}">
          ${head}
          <ul class="panelist-grid">${members.map(card).join("")}</ul>
        </section>`;
    }).join("");
  }

  // ----- Events -----
  const events = document.getElementById("event-list");
  if (events && typeof EVENTS !== "undefined" && Array.isArray(EVENTS)) {
    events.innerHTML = EVENTS.map((e) => {
      const link = e.url
        ? `<a class="event-link" href="${esc(e.url)}" target="_blank" rel="noopener">Details &rarr;</a>`
        : "";
      return `
        <li class="event-card${e.upcoming ? " upcoming" : ""}">
          <span class="event-badge">${e.upcoming ? "Next Up" : "Recap"}</span>
          <p class="event-date">${esc(e.date)}</p>
          <h3 class="event-title">${esc(e.title)}</h3>
          <p class="event-venue">${esc(e.venue)}</p>
          <p class="event-desc">${esc(e.description)}</p>
          ${link}
        </li>`;
    }).join("");
  }

  // ----- Mobile nav -----
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // ----- Active nav cell on scroll -----
  const cells = Array.from(document.querySelectorAll(".nav-cell"));
  const sections = cells
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        cells.forEach((c) => c.classList.toggle("active", c.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  // ----- Footer year -----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
