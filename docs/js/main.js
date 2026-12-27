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
           </div>`
        : "";
      return `
        <section class="panelist-group ${esc(g.key)}">
          ${head}
          <ul class="panelist-grid">${members.map(card).join("")}</ul>
        </section>`;
    }).join("");
  }

  // ----- Events (upcoming) -----
  const events = document.getElementById("event-list");
  if (events && typeof EVENTS !== "undefined" && Array.isArray(EVENTS)) {
    if (!EVENTS.length) {
      events.innerHTML = `<li class="event-empty">No panels on the calendar yet. Check back soon, or scroll down for recaps of past panels.</li>`;
    } else {
      events.innerHTML = EVENTS.map((ev) => {
        const link = ev.url
          ? `<a class="event-link" href="${esc(ev.url)}" target="_blank" rel="noopener">Details &rarr;</a>`
          : "";
        return `
          <li class="event-card upcoming">
            <span class="event-badge">Next Up</span>
            <p class="event-date">${esc(ev.date)}</p>
            <h3 class="event-title">${esc(ev.title)}</h3>
            <p class="event-venue">${esc(ev.venue)}</p>
            <p class="event-desc">${esc(ev.description || "")}</p>
            ${link}
          </li>`;
      }).join("");
    }
  }

  // ----- Recaps (past) -----
  const youtubeId = (url) => {
    if (!url) return "";
    const m = String(url).match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  };
  // Recap lineups: the host first, then the roster order in panelists.js
  // (main panelists in listed order, then guests). Names not on the
  // roster keep their written order after everyone else.
  const rosterIndex = {};
  if (typeof PANELISTS !== "undefined" && Array.isArray(PANELISTS)) {
    PANELISTS.forEach((p, i) => { rosterIndex[p.name.toLowerCase()] = i; });
  }
  const rosterRank = (label) => {
    if (/\(host\)/i.test(label)) return -1;
    const key = String(label).replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase();
    return key in rosterIndex ? rosterIndex[key] : Number.MAX_SAFE_INTEGER;
  };
  const orderPanelists = (names) => names
    .map((n, i) => ({ n, i, r: rosterRank(n) }))
    .sort((x, y) => x.r - y.r || x.i - y.i)
    .map((x) => x.n);

  const recaps = document.getElementById("recap-list");
  if (recaps && typeof RECAPS !== "undefined" && Array.isArray(RECAPS)) {
    recaps.innerHTML = RECAPS.map((r) => {
      const id = youtubeId(r.video);
      const media = id
        ? `<div class="recap-video">
             <iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(r.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
           </div>`
        : `<div class="recap-video recap-video-empty"><span>Video coming soon</span></div>`;
      const lineup = orderPanelists(r.panelists || []);
      const people = lineup.length
        ? `<p class="recap-label">On the panel</p>
           <ul class="recap-people">${lineup.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
        : "";
      const links = (r.links || []).length
        ? `<ul class="recap-links">${r.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &rarr;</a></li>`).join("")}</ul>`
        : "";
      return `
        <li class="recap-card">
          ${media}
          <div class="recap-body">
            <p class="event-date">${esc(r.venue)} &middot; ${esc(r.date)}</p>
            <h3 class="recap-title">${esc(r.title)}</h3>
            <p class="recap-summary">${esc(r.summary || "")}</p>
            ${people}
            ${links}
          </div>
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
