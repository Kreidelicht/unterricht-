/* BOS Science Lab · home page: show, filter and search the catalogue */
(function () {
  const C = window.CATALOGUE;
  const NEW_DAYS = 7, NEW_MAX = 6;
  const now = new Date();
  const when = d => new Date(d.length === 10 ? d + "T12:00:00" : d);
  const strandOf = Object.fromEntries(C.strands.map(s => [s.id, s]));
  const sims = C.simulations;
  const isNew = new Set([...sims].filter(s => (now - when(s.date)) / 864e5 <= NEW_DAYS)
    .sort((a, b) => when(b.date) - when(a.date)).slice(0, NEW_MAX).map(s => s.slug));

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = s => "view.html?s=" + s.slug;
  const pic = s => "previews/" + s.slug + ".webp";
  const norm = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const used = C.strands.filter(st => sims.some(s => s.strand === st.id));
  /* Lesson label: "Lesson 8: Atoms and elements", or only the topic for simulations not yet used in a lesson */
  const label = s => s.lesson ? `Lesson ${s.lesson}: ${s.lessonTitle}` : s.topic;
  const order = (a, b) => (a.lesson || 999) - (b.lesson || 999) || sims.indexOf(a) - sims.indexOf(b);

  const q = new URLSearchParams(location.search);
  const state = { strand: strandOf[q.get("strand")] ? q.get("strand") : "all", search: q.get("search") || "" };
  function writeUrl() {
    const p = new URLSearchParams();
    if (state.strand !== "all") p.set("strand", state.strand);
    if (state.search) p.set("search", state.search);
    const s = p.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }

  document.getElementById("lead").textContent =
    `${sims.length} interactive Science simulations for Class 7/8, made for our lessons. Share your screen and explore them together, or let students try them on their iPads.`;

  /* Latest simulation */
  const latest = [...sims].sort((a, b) => when(b.date) - when(a.date))[0];
  document.getElementById("newest").innerHTML = `
    <p class="label">Latest simulation</p>
    <a class="feature" href="${link(latest)}">
      <img src="${pic(latest)}" alt="" width="1200" height="750" fetchpriority="high">
      <div class="cap">
        <div><h2>${esc(latest.title)}</h2><p>${esc(label(latest))}</p></div>
        <span class="open">Open</span>
      </div>
    </a>`;

  /* Lesson path */
  const lessons = [];
  sims.filter(s => s.lesson).forEach(s => {
    let l = lessons.find(x => x.n === s.lesson);
    if (!l) lessons.push(l = { n: s.lesson, title: s.lessonTitle, strand: s.strand, sims: [] });
    l.sims.push(s);
  });
  lessons.sort((a, b) => a.n - b.n);
  document.getElementById("path-list").innerHTML = lessons.map(l => `
    <li class="${l.strand === "chemistry" ? "chem" : ""}">
      <a href="${l.sims.length === 1 ? link(l.sims[0]) : "#sim-" + l.sims[0].slug}">
        <span class="dot" aria-hidden="true">${l.n}</span>
        <span class="l-title"><span class="visually-hidden">Lesson ${l.n}: </span>${esc(l.title)}</span>
        <span class="l-sims">${l.sims.map(s => esc(s.title)).join(", ")}</span>
      </a>
    </li>`).join("");

  /* Filter */
  const strandFilter = document.getElementById("strand-filter");
  strandFilter.innerHTML = [{ id: "all", name: "All" }, ...used].map(s =>
    `<button type="button" role="radio" data-value="${s.id}">${esc(s.name)}</button>`).join("");
  const searchField = document.getElementById("search");
  searchField.value = state.search;

  strandFilter.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    state.strand = b.dataset.value; draw();
  });
  strandFilter.addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const bs = [...strandFilter.querySelectorAll("button")];
    const i = bs.findIndex(b => b.dataset.value === state.strand);
    const n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length];
    state.strand = n.dataset.value; draw(); n.focus();
  });
  let t;
  searchField.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.search = searchField.value.trim(); draw(); }, 120);
  });

  function matches(s) {
    if (state.strand !== "all" && s.strand !== state.strand) return false;
    if (state.search) {
      const hay = norm([s.title, s.text, s.lessonTitle || "", s.topic || "", s.lesson ? "lesson " + s.lesson : "", strandOf[s.strand].name, ...s.codes].join(" "));
      return norm(state.search).split(/\s+/).every(w => hay.includes(w));
    }
    return true;
  }

  function card(s) {
    const tags = [];
    if (isNew.has(s.slug)) tags.push(`<span class="tag new">New</span>`);
    s.codes.forEach(c => tags.push(`<span class="tag" title="Cambridge learning objective">${esc(c)}</span>`));
    return `<a class="sim" id="sim-${s.slug}" href="${link(s)}" data-strand="${s.strand}">
      <div class="pic"><img src="${pic(s)}" alt="" loading="lazy" width="1200" height="750"
        onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'empty',innerHTML:'<img src=&quot;assets/icon-192.png&quot; alt=&quot;&quot;>'}))"></div>
      <div><span class="lesson">${esc(label(s))}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="tags">${tags.join("")}</div></div>
    </a>`;
  }

  function draw() {
    strandFilter.querySelectorAll("button").forEach(b => {
      const on = b.dataset.value === state.strand;
      b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1;
    });
    writeUrl();
    const html = used.map(st => {
      const list = sims.filter(s => s.strand === st.id && matches(s)).sort(order);
      if (!list.length) return "";
      return `<section class="strand" data-strand="${st.id}" aria-labelledby="st-${st.id}">
        <div class="strand-head"><h2 id="st-${st.id}">${esc(st.name)}</h2><p>${esc(st.text)}</p>
          <span class="count">${list.length} ${list.length === 1 ? "simulation" : "simulations"}</span></div>
        <div class="grid">${list.map(card).join("")}</div>
      </section>`;
    }).join("");
    document.getElementById("list").innerHTML = html || `
      <div class="nothing">
        <h2>No simulation for this yet</h2>
        <p>Try another word or clear the filter.</p>
        <button class="button" type="button" id="reset">Clear filter</button>
      </div>`;
    const r = document.getElementById("reset");
    if (r) r.onclick = () => { state.strand = "all"; state.search = ""; searchField.value = ""; draw(); };
  }

  const last = sims.reduce((m, s) => when(s.date) > when(m) ? s.date : m, sims[0].date);
  document.getElementById("updated").textContent = "Last updated " +
    when(last).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  draw();
})();
