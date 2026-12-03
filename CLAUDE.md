# Hinweise für Claude Code

Dieses Repo ist eine statische Website (GitHub Pages, kein Build-Schritt).

- Jede Seite liegt in `physik/<ordner>/` oder `mathe/<ordner>/` und heißt `index.html`.
- Ordnernamen: klein, Bindestriche, keine Umlaute (ä→ae, ö→oe, ü→ue, ß→ss).
- Jede neue Seite bekommt einen Eintrag in `seiten.json` (Felder: fach, gruppe, pfad, titel, text).
  Gruppen in Physik: Mechanik, Energie, Elektrizität, Wärme, Optik, Akustik,
  Atom- und Kernphysik, Astronomie, MSA-Prüfung. In Mathe: Klasse 4 … Klasse 10, Für alle Klassen.
- Vor `</body>` jeder Seite steht ein kleines Skript „Zurueck-Knopf“ (zeigt in der Web-App einen
  Knopf zur Übersicht). Bei neuen Seiten aus einer bestehenden Seite kopieren.
- Eine bestehende Seite ersetzen: Ordnername beibehalten, damit Links in Schoolwork und PDFs gültig bleiben.
- Danach `git add -A && git commit -m "…" && git push`.
