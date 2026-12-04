/*
  BOS Science Lab · catalogue of all simulations
  ----------------------------------------------
  To add a simulation:
    1. Put the HTML file in  simulations/<short-name>/index.html
    2. Put a preview image in  previews/<short-name>.webp  (optional; a placeholder is shown otherwise)
    3. Add an entry below under "simulations" (mind the comma)
  "date"   = day the simulation was added ("2026-10-12" or with time "2026-10-12T18:14")
  "lesson" = lesson number in Class 7/8 (leave out "lesson" and "lessonTitle" and give a "topic" instead
             for simulations not used in a lesson yet), "codes" = Cambridge Stage 7 learning objectives
  "strand" = biology, chemistry, physics or earth (only strands with simulations are shown)
*/
window.CATALOGUE = {
  "strands": [
    { "id": "biology",   "name": "Biology",         "text": "Cells, microorganisms and how to identify them." },
    { "id": "chemistry", "name": "Chemistry",       "text": "The particle model, atoms, elements, compounds and mixtures." },
    { "id": "physics",   "name": "Physics",         "text": "Forces, energy, sound and electricity." },
    { "id": "earth",     "name": "Earth and space", "text": "The restless Earth, the water cycle and the solar system." }
  ],

  "simulations": [
    { "slug": "bacteria-lab", "title": "Bacteria Lab", "strand": "biology", "lesson": 3, "lessonTitle": "Alive or not?",
      "codes": ["7Bp.01", "7Bs.01"], "date": "2026-09-16",
      "text": "Watch a single bacterium swim, feed, grow and split in two, then grow a whole colony in the growth lab." },
    { "slug": "rot-lab", "title": "Rot Lab", "strand": "biology", "lesson": 4, "lessonTitle": "Microorganisms at work",
      "codes": ["7Be.01"], "date": "2026-09-18",
      "text": "A dead leaf in five places, from compost heap to bog. Warmth, water and air decide how fast the decomposers work." },
    { "slug": "microscope-lab", "title": "Microscope Lab", "strand": "biology", "lesson": 5, "lessonTitle": "Dichotomous keys",
      "codes": ["7Bp.04"], "date": "2026-09-23",
      "text": "Put a slide under the microscope, focus, and use the key to find out which microbe it is." },

    { "slug": "tiny-particles-lab", "title": "Tiny Particles Lab", "strand": "chemistry", "lesson": 7, "lessonTitle": "Tiny particles",
      "codes": ["7Cm.06", "7Cm.05"], "date": "2026-09-30",
      "text": "Particles in solids, liquids and gases. Heat them up and watch them melt, boil and spread out." },
    { "slug": "atoms-lab", "title": "Atoms Lab", "strand": "chemistry", "lesson": 8, "lessonTitle": "Atoms and elements",
      "codes": ["7Cm.01", "7Cm.02"], "date": "2026-10-01",
      "text": "Zoom from a gold bar down to its atoms, then decide for each substance: element or not?" },
    { "slug": "bond-lab", "title": "Bond Lab", "strand": "chemistry", "lesson": 9, "lessonTitle": "Elements and compounds",
      "codes": ["7Cm.04", "7Cm.07", "7Cp.01"], "date": "2026-10-07",
      "text": "Drag atoms together and build particles like water, as ball-and-stick or realistic models." },
    { "slug": "mixture-lab", "title": "Mixture Lab", "strand": "chemistry", "lesson": 10, "lessonTitle": "Mixtures",
      "codes": ["7Cm.04", "7Cm.07"], "date": "2026-10-08T19:21",
      "text": "Mix iron and sulfur, pull the iron out with a magnet, or heat it until a new compound forms." },
    { "slug": "air-lab", "title": "Air Lab", "strand": "chemistry", "lesson": 10, "lessonTitle": "Mixtures",
      "codes": ["7Cm.04", "7ESp.03"], "date": "2026-10-09",
      "text": "A hundred particles of air in a box. Tap them, sort them and see that air is a mixture of gases." },

    { "slug": "separation-lab", "title": "Separation Lab", "strand": "chemistry", "lesson": 11, "lessonTitle": "Separating mixtures",
      "codes": ["7Cm.04"], "date": "2026-10-13T18:05",
      "text": "Separate a mixture with a sieve, a magnet, a filter or by evaporating, then get sand and salt back from salty sand." },
    { "slug": "metals-lab", "title": "Metals Lab", "strand": "chemistry", "topic": "Metals and non-metals",
      "codes": ["7Cm.03", "7Cp.05"], "date": "2026-10-13T17:49",
      "text": "Test six samples for shine, electricity, heat, hammering, magnetism and sound, then find metals and non-metals in the periodic table." },
    { "slug": "periodic-table-lab", "title": "Periodic Table Lab", "strand": "chemistry", "topic": "The periodic table",
      "codes": ["7Cm.02", "7Cm.03", "7Cm.06"], "date": "2026-10-14T16:30",
      "text": "All 118 elements. Tap one for a photo, where you meet it, a wow fact and a zoom into its particles, then heat the whole table and watch it melt and boil." },
    { "slug": "alloy-lab", "title": "Alloy Lab", "strand": "chemistry", "lesson": 13, "lessonTitle": "Alloys",
      "codes": ["7Cp.06", "7Cp.07"], "date": "2026-11-03T21:30",
      "text": "Melt a metal, add another element, stir and let it cool: make steel, brass, bronze or 18 carat gold. Then push the layers and see why an alloy is harder." },

    { "slug": "sound-lab", "title": "Sound Lab", "strand": "physics", "topic": "Sound",
      "codes": ["7Ps.01", "7Ps.02"], "date": "2026-10-13T17:48",
      "text": "Watch sound travel through air, pump the air out of a ringing bell jar, and time an echo from a cliff." },
    { "slug": "circuit-lab", "title": "Circuit Lab", "strand": "physics", "topic": "Electricity",
      "codes": ["7Pe.01", "7Pe.02", "7Pe.03", "7Pe.04", "7Pe.05"], "date": "2026-10-13T17:47",
      "text": "Close a switch to watch electrons flow, test which objects conduct, and move an ammeter around a series circuit." },
    { "slug": "blackout-lab", "title": "Blackout Lab", "strand": "physics", "lesson": 15, "lessonTitle": "Circuits and symbols",
      "codes": ["7Pe.01", "7Pe.02", "7Pe.05"], "date": "2026-11-10T20:00",
      "text": "An escape room adventure in the dark school lab. Fix a torch, draw the missing wires on the blackboard, test conductors, repair the door circuit and get out." },
    { "slug": "magnet-lab", "title": "Magnet Lab", "strand": "physics", "lesson": 17, "lessonTitle": "Magnets and electromagnets",
      "codes": ["8Pe.01", "8Pe.02", "8Pe.03"], "date": "2026-11-18T12:00",
      "text": "Move magnets over iron filings, field lines and compasses, then build an electromagnet and test turns, cells and the core." },

    { "slug": "earth-lab", "title": "Restless Earth Lab", "strand": "earth", "lesson": 6, "lessonTitle": "Restless Earth",
      "codes": ["7ESp.01", "7ESp.02"], "date": "2026-10-13T18:00",
      "text": "Look inside the Earth, move the plates at four kinds of boundary, and see where volcanoes and earthquakes are." },
    { "slug": "solar-system-lab", "title": "Solar System Lab", "strand": "earth", "lesson": 18, "lessonTitle": "Our solar system",
      "codes": ["7ESs.01", "7ESs.02"], "date": "2026-11-19T20:00",
      "text": "Fly round the Sun and eight real planets, line them up in real sizes, ride a particle of light to Neptune, race the planets and throw your own planets into orbit." },
    { "slug": "nebula-lab", "title": "Nebula Lab", "strand": "earth", "lesson": 19, "lessonTitle": "How the solar system was born",
      "codes": ["7ESs.01"], "date": "2026-11-25T10:00",
      "text": "Explode a star next to a giant cloud, watch gravity pull it into a spinning disc until the Sun switches on, then drop seeds and grow rocky planets and giants." },
    { "slug": "gravity-lab", "title": "Gravity Lab", "strand": "earth", "lesson": 20, "lessonTitle": "Gravity",
      "codes": ["7ESs.02", "7Pf.03"], "date": "2026-11-27T12:00",
      "text": "Jump on the Moon, Mars, the Earth and Jupiter, fire Newton's cannon into orbit, and switch off the Sun's gravity." },
    { "slug": "mission-lab", "title": "Mission Lab", "strand": "earth", "lesson": 21, "lessonTitle": "Meet a planet",
      "codes": ["7ESs.01", "7ESs.02"], "date": "2026-12-02T08:00",
      "text": "Fly New Horizons to Pluto, steer the Jupiter slingshot, take photos, visit any world, then ride light to the galaxies." },
    { "slug": "galaxy-lab", "title": "Galaxy Lab", "strand": "earth", "lesson": 22, "lessonTitle": "Our galaxy",
      "codes": ["8ESs.01"], "date": "2026-12-04T08:00",
      "text": "Look inside a spiral galaxy, switch off gravity, find the Sun in the Milky Way, see the band from Earth and sort galaxy shapes." }
  ]
};
