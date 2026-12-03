# Mathe & Physik – Simulationen und Spiele

Interaktive HTML-Seiten für den Unterricht (Klasse 4–10), veröffentlicht über GitHub Pages:
https://kreidelicht.github.io/unterricht-/

## Aufbau

```
index.html          Übersicht (liest seiten.json)
seiten.json         Liste aller Seiten: Fach, Gruppe, Pfad, Titel, Kurztext
physik/<name>/      eine Seite pro Ordner, Einstieg immer index.html
mathe/<name>/
assets/             Icons, Vorschaubilder (assets/vorschau/<fach>--<ordner>.webp)
bos-science/        Science Lab (Englisch) mit eigenem Katalog catalogue.js
```

## Neue Seite hinzufügen

1. Ordner anlegen, z. B. `physik/druck/`, die Datei als `index.html` hineinlegen
   (Bilder, Skripte usw. in denselben Ordner).
2. In `seiten.json` einen Eintrag ergänzen:
   `{"fach": "physik", "gruppe": "Mechanik", "pfad": "physik/druck/", "titel": "Druck", "text": "Ein Satz, worum es geht."}`
3. Vorschaubild als `assets/vorschau/<fach>--<ordner>.webp` ablegen (800×500).
4. Committen und pushen. Nach ein bis zwei Minuten ist die Seite online.

Eine Seite ändern: Datei ersetzen, committen, pushen. Die Adresse bleibt gleich.
