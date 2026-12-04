/* =====================================================================
   GOS · Physik MSA – Liste aller Simulationen
   ---------------------------------------------------------------------
   Neue Simulation hinzufügen:
   1. HTML-Datei in den Ordner  simulationen/  legen (z. B. druck.html)
   2. Optional ein Vorschaubild  vorschau/druck.jpg  (16:10, ca. 960 × 600)
   3. Unten beim passenden Thema einen Eintrag ergänzen:
        { id: "druck", titel: "Druck-Labor", satz: "Ein Satz, worum es geht.",
          versuche: ["Versuch 1", "Versuch 2"], neu: true },
      Die id muss genau wie der Dateiname heißen (ohne .html).
   4. Neues Thema: einen weiteren Block { nr, id, titel, satz, farbe, icon, formeln, sims } anlegen.
      icon: bewegung | kraft | hebel | energie | waerme | strom | licht | atom
   "neu: true" markiert die Simulation in der Übersicht.
   ===================================================================== */

window.GOS_SIMS = {
  stand: "Dezember 2026",
  themen: [
    {
      nr: "01", id: "bewegung", titel: "Bewegung", farbe: "#2F6FA3", icon: "bewegung",
      satz: "Weg, Zeit und Geschwindigkeit – vom gleichmäßigen Fahren bis zum Bremsen.",
      formeln: ["<i>v</i> = <i>s</i> : <i>t</i>", "<i>a</i> = Δ<i>v</i> : Δ<i>t</i>", "<i>s</i> = ½ · <i>a</i> · <i>t</i>²"],
      sims: [
        { id: "gleichfoermige-bewegung", titel: "Gleichförmige Bewegung", neu: true,
          satz: "Ein Wagen fährt mit konstanter Geschwindigkeit. Weg und Zeit messen, s-t-Diagramm zeichnen.",
          versuche: ["Weg messen", "s-t-Diagramm", "Geschwindigkeit"] },
        { id: "beschleunigte-bewegung", titel: "Beschleunigte Bewegung", neu: true,
          satz: "Der Wagen wird immer schneller: Geschwindigkeit und Beschleunigung im Diagramm.",
          versuche: ["v-t-Diagramm", "Beschleunigung", "Vergleich"] },
        { id: "freier-fall", titel: "Freier Fall", neu: true,
          satz: "Kugel und Feder fallen – mit und ohne Luft. Fallzeit und Fallhöhe.",
          versuche: ["Fallröhre", "Fallhöhe", "mit und ohne Luft"] },
        { id: "anhalteweg", titel: "Anhalteweg", neu: true,
          satz: "Reaktionsweg und Bremsweg im Straßenverkehr – bei Nässe und mit Handy.",
          versuche: ["Anhalteweg", "Schafft er es?"] }
      ]
    },
    {
      nr: "02", id: "kraefte", titel: "Kräfte", farbe: "#007A7A", icon: "kraft",
      satz: "Kräfte messen und zeichnen, Gewichtskraft, Kraft und Gegenkraft, Reibung.",
      formeln: ["<i>F</i><sub>G</sub> = <i>m</i> · <i>g</i>", "<i>F</i> = <i>D</i> · <i>s</i>", "<i>F</i><sub>R</sub> = <i>μ</i> · <i>F</i><sub>N</sub>"],
      sims: [
        { id: "hookesches-gesetz", titel: "Federkraftmesser und hookesches Gesetz", neu: true,
          satz: "Wägestücke an die Feder hängen, Verlängerung messen und das F-s-Diagramm zeichnen.",
          versuche: ["Messreihe", "Federhärte D"] },
        { id: "masse-gewichtskraft", titel: "Masse und Gewichtskraft", neu: true,
          satz: "Dieselbe Masse auf Erde, Mond und Jupiter: Die Gewichtskraft ändert sich, die Masse nicht.",
          versuche: ["Planeten", "Ortsfaktor g"] },
        { id: "kraefte-pfeile", titel: "Kräfte als Pfeile", neu: true,
          satz: "Kräfte zeichnen und zusammensetzen: gleiche Richtung, entgegengesetzt und im Winkel.",
          versuche: ["Kräfteplan", "Resultierende"] },
        { id: "wechselwirkung", titel: "Wechselwirkung",
          satz: "Kraft und Gegenkraft im Versuch: Zwei Wagen stoßen sich ab, eine Lampe hängt am Kabel.",
          versuche: ["Zwei Wagen", "Lampe am Kabel"] },
        { id: "reibung", titel: "Reibung am Kraftmesser",
          satz: "Ein Motor zieht den Klotz: erst haftet er, dann reißt er los und gleitet.",
          versuche: ["Haften", "Gleiten", "vier Untergründe"] },
        { id: "schiefe-ebene", titel: "Schiefe Ebene",
          satz: "Das Brett wird langsam angehoben. Bei welchem Winkel beginnt der Klotz zu rutschen?",
          versuche: ["Kräfte zerlegen", "Rutschwinkel"] }
      ]
    },
    {
      nr: "03", id: "kraftwandler", titel: "Kraftwandler", farbe: "#5B4A99", icon: "hebel",
      satz: "Hebel und Rollen sparen Kraft. Dafür wird der Weg länger.",
      formeln: ["<i>F</i><sub>1</sub> · <i>l</i><sub>1</sub> = <i>F</i><sub>2</sub> · <i>l</i><sub>2</sub>", "<i>F</i><sub>Z</sub> = <i>F</i><sub>G</sub> : <i>n</i>"],
      sims: [
        { id: "hebel", titel: "Der Hebel",
          satz: "Massestücke und Kraftmesser verschieben, bis der Hebel im Gleichgewicht ist.",
          versuche: ["Hebelwaage", "Einseitiger Hebel", "Brechstange"] },
        { id: "flaschenzug", titel: "Der Flaschenzug",
          satz: "Seilstücke zählen und sehen, wie sich Zugkraft und Seilweg verändern.",
          versuche: ["Feste Rolle", "Lose Rolle", "Flaschenzug"] }
      ]
    },
    {
      nr: "04", id: "energie", titel: "Energie", farbe: "#C2551F", icon: "energie",
      satz: "Energie wird umgewandelt, aber sie geht nie verloren – Arbeit, Leistung, Wirkungsgrad.",
      formeln: ["<i>W</i> = <i>F</i> · <i>s</i>", "<i>E</i><sub>Lage</sub> = <i>m</i> · <i>g</i> · <i>h</i>", "<i>P</i> = <i>W</i> : <i>t</i>", "<i>η</i> = <i>E</i><sub>nutz</sub> : <i>E</i><sub>zu</sub>"],
      sims: [
        { id: "mechanische-arbeit", titel: "Mechanische Arbeit", neu: true,
          satz: "Eine Kiste ziehen und heben: Wann wird Arbeit verrichtet, und sparen Rampe oder Flaschenzug Arbeit?",
          versuche: ["Kiste ziehen", "Kiste heben", "Arbeit oder nicht?"] },
        { id: "energie-labor", titel: "Energie-Labor", neu: true,
          satz: "Pendel, Halfpipe und Federkatapult mit Energiesäulen, die sich live füllen und leeren.",
          versuche: ["Pendel", "Halfpipe", "Federkatapult"] },
        { id: "energiebahn", titel: "Energiebahn", neu: true,
          satz: "Eine Achterbahn mit zwei Hügeln: Schafft der Zug es über den Berg – mit und ohne Reibung?",
          versuche: ["Seite", "Verfolgen", "Mitfahren"] },
        { id: "hubarbeit-leistung", titel: "Hubarbeit und Leistung", neu: true,
          satz: "Ein Kran hebt Ziegel auf den Rohbau: Wie viel Arbeit, wie lange, welche Leistung?",
          versuche: ["Masse", "Höhe", "Motorleistung"] },
        { id: "wirkungsgrad", titel: "Wirkungsgrad", neu: true,
          satz: "Ein Motor hebt eine Last. Wie viel der elektrischen Energie kommt wirklich an?",
          versuche: ["Energiefluss", "zwei Motoren"] }
      ]
    },
    {
      nr: "05", id: "waerme", titel: "Wärme", farbe: "#B23A3A", icon: "waerme",
      satz: "Stoffe erwärmen sich unterschiedlich schnell und dehnen sich aus, Dämmung hält die Wärme drin – und beim Schmelzen und Sieden ändert sich der Zustand.",
      formeln: ["<i>Q</i> = <i>m</i> · <i>c</i> · Δ<i>T</i>", "<i>Q</i> = <i>P</i> · <i>t</i>"],
      sims: [
        { id: "waerme-wasser-oel", titel: "Wärme: Wasser und Öl", neu: true,
          satz: "Ein Tauchsieder erwärmt Wasser und Öl. Welches wird schneller heiß?",
          versuche: ["T-t-Diagramm", "spezifische Wärmekapazität"] },
        { id: "waermedaemmung", titel: "Wärmedämmung", neu: true,
          satz: "Drei Dosen mit heißem Wasser kühlen ab – ohne Dämmung, mit Wolle, mit Styropor.",
          versuche: ["Abkühlkurven", "Wärmebild"] },
        { id: "waermeausdehnung", titel: "Wärmeausdehnung", neu: true,
          satz: "Ein Metallrohr wird mit warmem Wasser erwärmt und länger – und ein Bimetallstreifen schaltet eine Lampe.",
          versuche: ["Metallrohr", "Bimetall"] },
        { id: "aggregatzustaende", titel: "Aggregatzustände", neu: true,
          satz: "Eis auf der Heizplatte: Warum bleibt die Temperatur beim Schmelzen und Sieden stehen? Mit Teilchenmodell.",
          versuche: ["Schmelzkurve", "Siedekurve", "Teilchenmodell"] }
      ]
    },
    {
      nr: "06", id: "elektrizitaet", titel: "Elektrizität", farbe: "#8A6500", icon: "strom",
      satz: "Stromkreise bauen, Spannung und Stromstärke messen, Energie im Haushalt – und wie Solarzelle, Motor, Generator und Transformator funktionieren.",
      formeln: ["<i>R</i> = <i>U</i> : <i>I</i>", "<i>P</i> = <i>U</i> · <i>I</i>", "<i>E</i> = <i>P</i> · <i>t</i>", "<i>U</i><sub>2</sub> : <i>U</i><sub>1</sub> = <i>N</i><sub>2</sub> : <i>N</i><sub>1</sub>"],
      sims: [
        { id: "stromkreis", titel: "Stromkreis: Reihe und parallel", neu: true,
          satz: "Auf dem Steckbrett: zwei Lampen in Reihe oder parallel, Spannung regeln und messen.",
          versuche: ["Reihenschaltung", "Parallelschaltung"] },
        { id: "ohmsches-gesetz", titel: "Ohmsches Gesetz", neu: true,
          satz: "Messreihe mit Widerständen und Glühlampe – die I-U-Kennlinien im Vergleich.",
          versuche: ["Widerstände", "Glühlampe"] },
        { id: "wirkungen-strom", titel: "Wirkungen des Stroms", neu: true,
          satz: "Ein Draht glüht, ein Elektromagnet hebt Büroklammern, eine Sicherung schmilzt.",
          versuche: ["Wärmewirkung", "Magnetwirkung", "Kurzschluss"] },
        { id: "strom-haushalt", titel: "Strom im Haushalt", neu: true,
          satz: "Fünf Geräte am Messgerät: Leistung, Energie und was der Strom kostet.",
          versuche: ["Leistung", "Energie", "Kosten"] },
        { id: "solarzelle", titel: "Solarzelle", neu: true,
          satz: "Ein Solarmodul unter der Lampe: Wie hängt die Leistung vom Winkel ab? Und was bringt eine Anlage auf dem Dach an einem Tag?",
          versuche: ["Licht und Winkel", "Tag und Ertrag"] },
        { id: "elektromotor", titel: "Elektromotor", neu: true,
          satz: "Eine Leiterschaukel im Hufeisenmagneten schlägt aus. Im Motor sorgt der Kommutator dafür, dass sich der Rotor weiterdreht.",
          versuche: ["Leiterschaukel", "Elektromotor"] },
        { id: "induktion-generator", titel: "Induktion und Generator", neu: true,
          satz: "Ein Magnet fährt in eine Spule, der Zeiger schlägt aus. Dann dreht sich ein Generator und das Lämpchen leuchtet.",
          versuche: ["Magnet und Spule", "Generator"] },
        { id: "transformator", titel: "Transformator", neu: true,
          satz: "Zwei Spulen auf einem Eisenkern: Mit den Windungszahlen wird die Spannung größer oder kleiner.",
          versuche: ["Spannung übersetzen", "Stromstärke und Leistung"] }
      ]
    },
    {
      nr: "07", id: "schwingungen", titel: "Schwingungen und Schall", farbe: "#1F6F8B", icon: "welle",
      satz: "Pendel schwingen, Lautsprecher auch: Schwingungsdauer, Frequenz, Tonhöhe und Lautstärke.",
      formeln: ["<i>f</i> = 1 : <i>T</i>", "<i>v</i> = <i>s</i> : <i>t</i>"],
      sims: [
        { id: "fadenpendel", titel: "Fadenpendel", neu: true,
          satz: "Zehn Schwingungen stoppen: Hängt die Schwingungsdauer von der Masse, der Auslenkung oder der Länge ab?",
          versuche: ["Länge", "Masse", "Auslenkung"] },
        { id: "schall", titel: "Schall", neu: true,
          satz: "Tongenerator, Lautsprecher und Oszilloskop: Frequenz und Amplitude hören und sehen – und wie schnell ist Schall?",
          versuche: ["Tonhöhe und Lautstärke", "Schallgeschwindigkeit"] }
      ]
    },
    {
      nr: "08", id: "licht", titel: "Licht", farbe: "#7A3E9D", icon: "licht",
      satz: "Schatten, Spiegel, Brechung, Linsen und die Farben im weißen Licht.",
      formeln: ["<i>α</i> = <i>β</i>", "1 : <i>f</i> = 1 : <i>g</i> + 1 : <i>b</i>"],
      sims: [
        { id: "finsternis", titel: "Finsternis-Labor",
          satz: "Kern- und Halbschatten, und warum es Sonnen- und Mondfinsternisse gibt.",
          versuche: ["Kern- und Halbschatten", "Sonnenfinsternis", "Mondfinsternis"] },
        { id: "reflexion", titel: "Reflexion am Spiegel", neu: true,
          satz: "An der Winkelscheibe messen: Einfallswinkel gleich Reflexionswinkel. Dazu das Spiegelbild.",
          versuche: ["Reflexionsgesetz", "glatt und rau", "Spiegelbild"] },
        { id: "brechung", titel: "Brechung und Totalreflexion", neu: true,
          satz: "Licht am Halbzylinder aus Glas oder Wasser – bis zur Totalreflexion im Lichtleiter.",
          versuche: ["Brechung", "Grenzwinkel", "Lichtleiter"] },
        { id: "sammellinse", titel: "Sammellinse", neu: true,
          satz: "Kerze, Linse und Schirm auf der optischen Bank: Wann ist das Bild scharf?",
          versuche: ["Bild scharf stellen", "Konstruktion", "Lupe"] },
        { id: "linsen-auge", titel: "Linsen und das Auge",
          satz: "Sammellinse und Zerstreuungslinse als Zeichnung, die Bildentstehung und das Auge.",
          versuche: ["Bildentstehung", "Zerstreuungslinse", "Das Auge"] },
        { id: "spektrum", titel: "Spektrum", neu: true,
          satz: "Ein Prisma zerlegt weißes Licht. Hinter Rot wird es am wärmsten: Infrarot.",
          versuche: ["Prisma", "Farbfilter", "Infrarot und UV"] },
        { id: "farblabor", titel: "Farblabor",
          satz: "Regenbogen, Körperfarben und Farben mischen.",
          versuche: ["Regenbogen", "Körperfarben", "Farben mischen"] }
      ]
    },
    {
      nr: "09", id: "materie", titel: "Materie und Kernphysik", farbe: "#2C7D57", icon: "atom",
      satz: "Dichte und Auftrieb, radioaktive Strahlung, Halbwertszeit, Strahlenschutz und die Kernspaltung.",
      formeln: ["<i>ρ</i> = <i>m</i> : <i>V</i>", "<i>N</i> = <i>N</i><sub>0</sub> · (½)<sup><i>t</i> : <i>T</i></sup>"],
      sims: [
        { id: "dichte", titel: "Dichte", neu: true,
          satz: "Wiegen, Volumen mit dem Überlaufgefäß messen – schwimmt der Körper oder sinkt er?",
          versuche: ["Masse", "Volumen", "Schwimmen oder sinken"] },
        { id: "auftrieb", titel: "Auftrieb", neu: true,
          satz: "Ein Körper am Kraftmesser taucht ins Überlaufgefäß: Die Auftriebskraft ist so groß wie die Gewichtskraft des verdrängten Wassers.",
          versuche: ["Eintauchtiefe", "Material", "Flüssigkeit"] },
        { id: "radioaktivitaet", titel: "Radioaktivität", neu: true,
          satz: "Zählrohr und Präparat: Welche Strahlung hält Papier, Aluminium oder Blei auf?",
          versuche: ["Abschirmung", "Halbwertszeit"] },
        { id: "alpha-beta-gamma", titel: "Alpha, Beta, Gamma", neu: true,
          satz: "Ein Atomkern in Großansicht: Was verlässt den Kern beim Zerfall – und welcher neue Kern entsteht?",
          versuche: ["Alphazerfall", "Betazerfall", "Gammastrahlung", "Zerfallsreihe"] },
        { id: "strahlungsarten", titel: "Drei Strahlungsarten", neu: true,
          satz: "Alpha, Beta und Gamma im Vergleich: Was hält Papier, Aluminium oder Blei auf, und was passiert zwischen geladenen Platten?",
          versuche: ["Abschirmung", "Geladene Platten", "Was strahlt hier?"] },
        { id: "halbwertszeit", titel: "Halbwertszeit", neu: true,
          satz: "1600 Atomkerne in einer Schale: zusehen, wie sie zerfallen, die Halbwertszeit ablesen und mit C-14 das Alter bestimmen.",
          versuche: ["Zerfall beobachten", "Welches Nuklid?", "Altersbestimmung"] },
        { id: "radioaktive-uhren", titel: "Radioaktive Uhren", neu: true,
          satz: "Uran wird im Kristall zu Blei: So misst man das Alter von Gestein und datiert Dinosaurier zwischen zwei Ascheschichten.",
          versuche: ["Uhr im Kristall", "Dino datieren", "Welche Uhr passt?"] },
        { id: "strahlung-mensch", titel: "Strahlung und Mensch", neu: true,
          satz: "Abstand, Abschirmung, Zeit: Bleib im Strahlenschutz-Labor unter 20 µSv. Dazu ein Hautschnitt mit Lupe aufs Erbgut und deine eigene Jahresdosis.",
          versuche: ["Strahlenschutz-Labor", "Außen oder innen", "Deine Jahresdosis"] },
        { id: "kernspaltung", titel: "Kernspaltung", neu: true,
          satz: "Ein Neutron spaltet Uran-235. Steuerstäbe halten die Kettenreaktion im Gleichgewicht.",
          versuche: ["Spaltung", "Kettenreaktion"] }
      ]
    }
  ]
};
