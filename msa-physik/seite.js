/* Übersicht aus simulationen.js aufbauen */
(function () {
  var D = window.GOS_SIMS, T = D.themen;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var link = function (s) { return "ansehen.html#" + encodeURIComponent(s.id); };
  var total = 0;
  T.forEach(function (t) { total += t.sims.length; });

  // Inhalt: wie in einem Buch – Thema, darunter die Versuche als Links
  document.getElementById("inhalt").innerHTML = T.map(function (t) {
    return '<div class="ih"><a class="ih-thema" href="#' + esc(t.id) + '">' + esc(t.titel) + '</a><ul>' +
      t.sims.map(function (s) { return '<li><a href="' + link(s) + '"><img src="vorschau/' + esc(s.id) + '.jpg" alt="" loading="lazy"><span>' + esc(s.titel) + "</span></a></li>"; }).join("") + "</ul></div>";
  }).join("");

  // Leiste: Themennamen als Text
  document.getElementById("leiste-in").innerHTML = T.map(function (t) {
    return '<a href="#' + esc(t.id) + '" data-t="' + esc(t.id) + '">' + esc(t.titel) + "</a>";
  }).join("");

  // Themen: Name, ein Satz, Formeln; darunter die Versuche als Abbildungen mit Bildunterschrift
  document.getElementById("themen").innerHTML = T.map(function (t) {
    return '<section class="th" id="' + esc(t.id) + '"><div class="th-kopf"><h2>' + esc(t.titel) + "</h2>" +
      '<p class="th-satz">' + esc(t.satz) + "</p>" +
      (t.formeln && t.formeln.length ? '<p class="th-f">' + t.formeln.join('<span class="sep"></span>') + "</p>" : "") +
      '</div><div class="abb">' + t.sims.map(function (s) {
        return '<a class="v" href="' + link(s) + '"><span class="v-bild"><img src="vorschau/' + esc(s.id) + '.jpg" alt="" loading="lazy" ' +
          'onerror="this.outerHTML=\'<span class=ph>' + esc(s.titel).replace(/'/g, "&#39;") + '</span>\'"></span>' +
          '<span class="v-titel">' + esc(s.titel) + '</span><span class="v-satz">' + esc(s.satz) + "</span>" +
          (s.versuche && s.versuche.length ? '<span class="v-teile">' + s.versuche.map(esc).join(", ") + "</span>" : "") +
          "</a>";
      }).join("") + "</div></section>";
  }).join("");

  document.getElementById("stand").textContent = total + " Simulationen" + (D.stand ? ", Stand " + D.stand : "");

  // aktuelles Thema in der Leiste unterstreichen
  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll("#leiste-in a"), function (a) { links[a.getAttribute("data-t")] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle("an", k === e.target.id); });
        var a = links[e.target.id], box = a && a.parentNode;
        if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    T.forEach(function (t) { io.observe(document.getElementById(t.id)); });
  }
})();

/* Auftakt: GOS groß, dann per Knopf, Taste, Scrollen oder Wischen in die Auswahl */
(function () {
  var root = document.documentElement, intro = document.getElementById("auftakt");
  var D = window.GOS_SIMS, n = 0;
  D.themen.forEach(function (t) { n += t.sims.length; });
  document.getElementById("auftakt-info").textContent = n + " Simulationen · " + D.themen.length + " Themen";

  document.getElementById("brand").addEventListener("click", function () {
    try { sessionStorage.removeItem("gos-auftakt"); } catch (e) {}
  });
  if (!root.classList.contains("mit-auftakt")) return;

  var done = false;
  function enter() {
    if (done) return; done = true;
    try { sessionStorage.setItem("gos-auftakt", "1"); } catch (e) {}
    root.classList.add("drin");
    setTimeout(function () { root.classList.remove("mit-auftakt"); root.classList.add("ohne-auftakt"); root.classList.remove("drin"); window.scrollTo(0, 0); }, 1300);
  }
  document.getElementById("eintreten").addEventListener("click", enter);
  document.addEventListener("keydown", function (e) {
    if (!done && ["Enter", " ", "ArrowDown", "PageDown"].indexOf(e.key) >= 0) { e.preventDefault(); enter(); }
  });
  intro.addEventListener("wheel", function (e) { if (e.deltaY > 12) enter(); }, { passive: true });
  var y0 = null;
  intro.addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  intro.addEventListener("touchmove", function (e) { if (y0 !== null && y0 - e.touches[0].clientY > 40) enter(); }, { passive: true });
})();
