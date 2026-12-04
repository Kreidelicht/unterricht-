# Hinweise für Claude Code

Dieses Repo ist eine statische Website (GitHub Pages, kein Build-Schritt).

- Jede Seite liegt in `physik/<ordner>/` oder `mathe/<ordner>/` und heißt `index.html`.
- Ordnernamen: klein, Bindestriche, keine Umlaute (ä→ae, ö→oe, ü→ue, ß→ss).
- Jede neue Seite bekommt einen Eintrag in `seiten.json` (Felder: fach, gruppe, pfad, titel, text, datum im Format JJJJ-MM-TT; die vier neuesten erscheinen oben unter „Neu dazugekommen“).
  Gruppen in Physik: Mechanik, Energie, Elektrizität, Wärme, Optik, Akustik,
  Atom- und Kernphysik, Astronomie, MSA-Prüfung. In Mathe: Klasse 4 … Klasse 10, Für alle Klassen.
- Spiele, Escape Rooms, Quizshows, Einstiege und Adventskalender bekommen zusätzlich das Feld `art`
  (Werte: Escape Rooms, Quizshows, Spiele für die Klasse, Einstiege, Adventskalender). Dann erscheinen
  sie im Bereich „Spiele“ im Raster nach Art und Klasse.
- Vorschaubild: Screenshot der Seite als `assets/vorschau/<fach>--<ordner>.webp` (800×500, WebP).
  Ohne Bild bleibt die Fläche in der Übersicht leer.
- `bos-science/` ist das englische Science Lab mit eigenem Katalog (`bos-science/catalogue.js`,
  Anleitung steht oben in der Datei). Die Übersicht liest diesen Katalog mit.
- `msa-physik/` ist die MSA-Übersicht (Themen mit Formeln). Sie zeigt die Seiten aus `physik/` an,
  die Liste steht in `msa-physik/simulationen.js`. Abweichende Ordnernamen stehen in `ORDNER` in `msa-physik/ansehen.html`.
  Neue MSA-Simulation: Seite nach `physik/<ordner>/`, Eintrag in `seiten.json` und in `msa-physik/simulationen.js`.
- Vor `</body>` jeder Seite steht ein kleines Skript „Zurueck-Knopf“ (zeigt in der Web-App einen
  Knopf zur Übersicht). Bei neuen Seiten aus einer bestehenden Seite kopieren.
- Eine bestehende Seite ersetzen: Ordnername beibehalten, damit Links in Schoolwork und PDFs gültig bleiben.
- Danach `git add -A && git commit -m "…" && git push`.
