# VocabQuest – Stand und Plan

Stand: Sonntag, 6. 12. 2026. **Das Spiel ist fertig** und unter https://tbdwerk-alt-julian.github.io/Julian-Vokabeltraining/ online. Alle Funktionen wurden einmal vollständig durchgegangen, das Ergebnis steht in [TESTBERICHT.md](TESTBERICHT.md).

## Fertigstellung am 6. 12. 2026

**Lernen**
- Units an- und abschalten, einem Gebiet zuordnen, „Nur diese“ vor einer Arbeit
- Neun Wortpakete für Klasse 9 und 10 mit je 30 Wörtern und Beispielsatz
- Listen einfügen mit Bericht und Erkennung, ob Englisch vorne steht
- Üben ohne Kampf über U, Runenstein, Pause und Vokabel-Fenster
- Grundkurs mit vier Antworten zur Wahl, Erweiterungskurs mit Lückentexten und Modus Streng
- Antwortprüfung mit Tippfehler-Toleranz nach Wortlänge und zweiter Schreibweise

**Spiel**
- Erfahrungskurve bis Level 100, alte Spielstände werden umgerechnet
- Jedes Gebiet merkt sich Quests, Truhen, Stationen und Boss-Tor getrennt
- Truhen und Stationen füllen sich täglich, goldene Truhen wöchentlich
- Zehn Runensplitter je Gebiet, fünf Felle für das Reittier
- Fähigkeitsbaum mit zehn Fähigkeiten und 99 Stufen
- Boss-Waffe spätestens nach einer festen Zahl von Siegen
- Ausrüstung und Trophäen nur einmal, Doppeltes wird zu Münzen
- Abspann nach dem Sieg über Ignatius
- Sicherungsdatei für Spielstände, Vokabeln und Einstellungen
- Handy im Querformat: alles im Bild

**Technik**
- Regeln in `src/rules.js`, Wortpakete in `src/packs.js`, 61 Tests unter `tests/` (`npm test`)

## Nächste sinnvolle Schritte

1. **Julians eigene Vokabeln eintragen**, sobald Buch und Unit bekannt sind: Vokabeln, Liste einfügen. Bis dahin tragen die neun Wortpakete.
2. **Julian spielen lassen** und zuschauen: Wo hakt es bei Steuerung, Tempo und Texten?
3. **Auf dem echten Handy prüfen**, iPhone und Android, quer. Im Test lief nur die Emulation im Browser.
4. **Balance nach echtem Spiel** nachziehen, falls ein Gebiet zu leicht oder zu zäh ist.

## Bewusst nicht enthalten

Multiplayer per Einladungslink, Freundesliste mit Rangliste, Erinnerungen als Push-Nachricht, freier Charakter-Editor, frei belegbare Tasten. Die ersten drei brauchen einen Server.

## Bekannte Grenzen

- Der Browser begrenzt die Bildrate auf die Hertz des Monitors.
- Auf dem Intel-Laptop „Schön“ einstellen, auf dem Gaming-PC „Sehr schön“.
- Die Figuren sind freie Low-Poly-Modelle von KayKit und Quaternius, kein Fotorealismus.
- Der Spielstand liegt im Browser des Geräts. Für ein zweites Gerät gibt es die Sicherungsdatei, kein Konto.

---

# Verlauf bis zum 1. 11. 2026

Der Rest dieser Datei ist der Bauplan aus der Woche vom 28. 10. bis 1. 11. 2026 und bleibt als Protokoll stehen.

Stand: Freitag, 31. 10. 2026. Alles unten ist im Spiel und committet, außer die Punkte unter „Offen“.

## Fertig bis 31. 10. (seit Donnerstag)

**Grafik**
- Himmel mit Atmosphäre, Wolken, Sonne, Mond, Sternen; Tag-Nacht-Zyklus (25 Min), Einstellung Tag/Abend/Nacht
- Nachbearbeitung: Bloom, Kantenglättung, Farbkorrektur, Vignette, Sonnenstrahlen, Linsenreflexe
- Echte Schatten, Wolkenschatten, Bäume im Wind, Pollen im Licht, Bodennebel
- Wetter: Wolken, Regen mit Spritzern, nasser Boden, Sturm mit verästelten Blitzen, Schneedecke
- Dichter Wald mit toten Bäumen, Farnen, umgestürzten Stämmen, 10 verlassene Hütten, 8 Ruinen
- Felsen mit Moos, Wasser mit Wellen, Bergkette am Horizont, Fackel nachts in der Hand

**Spiel**
- Kampf: Seitenkamera, Schlag-/Treffer-Animationen, Schadenszahlen, Bildschirmwackeln, Banner (Boss, Phase 2, Sieg, Level-Up)
- Gegner: Troll-Krieger (Ork), Schattenwichte (blaue Dämonen, schnell), Häuptling (roter Dämon), Waldtroll-Boss mit 2 Phasen hinter dem Festungstor (ab Level 10)
- Bewegung: Laufen/Rennen nach Tempo, Sprint mit Shift, Ausweichrolle, Reiten mit Galopp, Schwimmen, Fallschaden
- Hinweis-System (Grundkurs frei mit halbem Schaden, Erweiterungskurs über Hinweis-Punkte aus Quests), 10 Quests bei Bram, geheime Quest mit Mondklinge
- Schnellreise über fünf Lagerfeuer (entdecken, dann auf der Karte anklicken)
- Emotes (T/G/H), Rolle im Kampf mit Wirkung, Regenbogen nach Regen, Sternschnuppen, Vogelschwärme
- Zweites Gebiet **Wüste** (nach dem Waldtroll über die Weltkarte): Dünen, Oase mit Palmen, Kakteen, Sandsturm, Sandräuber, Sandteufel, Sandkönig, Sandwurm-Arena ab Level 25, eigene Quests und Lagerfeuer
- Drittes bis fünftes Gebiet: **Kirschen-Gebiet** (rosa Wald, Blütenwind, Kirschgeist ab Level 50), **Vulkan** (Asche, Lavasee, Lavaspalten, Lavadrache ab Level 75 – fliegt in Phase 2) und **Schattenfestung** (Level 100, Ignatius der Schattenkönig mit 4 Phasen und Spiegeln der vier Bosse). Jedes Gebiet mit eigenen Gegnern, Quests, Wetter, Karte, Lagerfeuern und Trophäe
- Boss-Belohnungen: Trophäen (Trollzahn, Wurmschuppe, Blütenkristall, Drachenkralle), Drop-Chance auf Boss-Waffe, alle 4 Trophäen = legendäre Waffe beim Schmied
- Begleiter Lumi: folgt dir, leuchtet gelb Richtung Truhe, findet Münzen
- Lager-Ausbau: Schmiede (Waffe +1 Stärke je Stufe), Stall (Reittier-Skills), Trophäenwand
- Vier Helden: Ritter, Schurkin, Magier, Barbar
- Händler Orrin: jede volle Stunde 15 Minuten im Lager, Tränke für Münzen, Kräfte für Kristalle (Schutzschild, Feuerschlag, Stärke, Glück)
- Inventar: 4 Kategorien à 20 Plätze (Waffen, Rüstung, Tränke, Sonstiges), Taste I
- Saison-Pass (30 Stufen, Willkommensstufe, Alles einsammeln), Tagesaufgaben (3 zur Wahl), Statistik-Seite, Login-Bonus
- HUD: HP/Ausdauer über der Hotbar, moderne Hotbar, Weltkarte im cleanen Stil, Minimap
- Sound: Musik (ruhig / Nacht / Kampf), Wind, Regen, Vögel, Grillen, Schritte, Hufe, Hiebe, Treffer, Münzen, Level-Up, Donner
- 3 Spielstände, Server-Sicherung, PWA fürs Handy, Querformat-Hinweis

**Balance und Kamera (Freitag)**
- HP wachsen mit dem Level (+3 pro Level, Level 100 = ca. 400 HP), Rüstung senkt Boss-Schaden, ein Fehler kostet nie mehr als 45 % der HP
- Kamera stößt nicht mehr durch Baumstämme, Kakteen und große Felsen; Held wird ausgeblendet, wenn die Kamera ganz nah ist
- Boss-Hallen: ebener Boden, keine Felsen und kein Gras, Sonne innen abgeblendet (Fackellicht), Lavadrache mit Stacheln, Beinen, Krallen und Glutbauch
- Saison-Pass öffnet sich nur noch einmal pro Tag von selbst (vorher bei jedem Gebietswechsel) und erst nach dem Tutorial
- Grafik-Automatik senkt die Stufe nur noch bei dauerhaft niedriger Bildrate (6 s unter 28 FPS, nie in den ersten 20 s, Shader-Hänger zählen nicht) – vorher wurde beim ersten Start fälschlich auf „Niedrig“ gestellt
- Bildrate auf dem Intel-Laptop bei „Schön“: ca. 45 FPS
- Ton Richtung USK 12–16 (Wunsch von Julian/Torsten, ausdrücklich ohne Blut): Funken- und Staubpartikel bei Treffern, Knurren/Brüllen der Gegner, Schrei des Helden, härtere Kampf-, Sieg- und Todestexte ohne Kinder-Emojis
- Story-Intro beim neuen Abenteuer: sechs düstere Zeilen mit Donner, Enter überspringt, danach Erwachen im Lager
- Trollgewölbe (Wald): Falltür neben der Boss-Halle bei 22/10 führt in ein Gewölbe mit vier Räumen (Eingangshalle, Wachraum, Schatzkammer, Thronraum), Wände mit Kollision, 20 Fackeln, sechs Stachelfallen in den Gängen (10×ZF Schaden, Rückstoß), Steinschlag beim ersten Betreten der Schatzkammer (16 Brocken, 14×ZF), Quest „Der Kerkermeister“ bei Bram (260 XP, 150 Münzen, Schild), drei Gittertüren mit Vokabel-Schloss (richtiges Wort öffnet, falsches kostet 8 HP), zwei goldene Truhen, zwei Elite-Wachen und der Kerkermeister (4× HP, 1,55× groß, Phönix-Trank und 150 Münzen), leuchtendes Ausgangspodest zurück in die Halle
- Fähigkeitsbaum (Taste K, auch im Pausemenü): ein Punkt pro Level ab Level 2, rückwirkend für alte Spielstände. Klinge +8 % Schaden je Stufe, Panzer −6 % Kampfschaden und +10 HP je Stufe, Verstand +1 s pro Wort je Stufe und ab Stufe 3 Revanche-Wörter +50 % Schaden; je 5 Stufen, wird gespeichert
- Titelsequenz: Auf dem Startbildschirm fliegt die Kamera 75 s lang über Lager, Hauptweg, Windmühle, See und Steinkreis (über den Baumkronen), mit Kinobalken
- Neuer Look: Held 23 % größer (Modell 0,92 statt 0,75), Kamera näher (7 statt 8,5 m), Bäume 35 % größer, filmische Farbkorrektur (mehr Kontrast, kühle Schatten, warme Lichter), dichterer Tiefennebel, Belichtung leicht gesenkt
- Windmühle am Seeweg (36/40) mit drehenden Flügeln, leuchtendem Fenster und Mehlsäcken; Steinkreis nördlich der Halle (40/−62) mit Decksteinen, Altar und grünem Runenring
- Ladebildschirm verschwindet auf langsamen Rechnern zuverlässig (4 Bilder unter 220 ms oder spätestens 30 s)
- Erdwege vom Lager zur Boss-Halle, zum See, zur Trollgrube und zur Westhütte (Bänder auf dem Gelände, Gras/Bäume/Felsen weichen aus), Laternenpfosten mit Licht am Hauptweg und sparsam an den anderen. Gesichtet: Wege und Laternen sichtbar; Westweg führt über die bestehende Flussbrücke
- Startbildschirm in Abendstimmung (Sonnenuntergang, Fackeln und Feuerschalen brennen); die Spieluhr startet erst beim Betreten der Welt am Morgen
- Lager befestigt (Wald, Wüste, Kirschen): Palisade aus Spitzpfählen mit vier Toren und Torfackeln, Wachturm mit Plattform, Geländer, Dach und Laterne, vier Feuerschalen, vier rote Banner mit Goldemblem; Flammen flackern, Banner wehen
- Versionsanzeige „Stand TT.MM., HH:MM“ auf dem Startbildschirm (Build-Zeit). Das Spiel prüft alle 60 s und beim Zurückkehren in den Tab die Datei version.json online; bei neuer Fassung erscheint oben „Neue Version online · Jetzt laden“ (löscht Caches, lädt neu). Service Worker holt Seitenaufrufe immer frisch vom Netz
- Kopfgeldtafel im Lager neben Bram (Brett mit drei Zetteln, Siegeln, Laterne, Schädel): E davor öffnet die Tagesaufgabe; Tagesaufgaben härter benannt
- Minimap: Elite rot mit Ring, Trollgrube als roter Ringpunkt, Münzbeutel als $; Statistik mit Finishern, Elite-Siegen, geborgenen Beuteln; Truhenbeute je Gebiet (goldene Truhen geben Set-Teile, Münzen skalieren mit dem Gebiet)
- Pausemenü im Glas-Look mit Tastenchips (zweispaltig), Siegfenster mit Goldrahmen
- Nach dem Laden eines Spielstands und nach dem Wiederbeleben 5 s Schutz vor Angriffen in der Welt
- Trollgrube im Dunkelwald (Wald, Süden bei −60/−180): Felsmaul mit Fackeln und Knochen, davor eine goldene Truhe, bewacht von den Elite-Trollen; Quest „Die Trollgrube“ bei Bram, Totenkopf-Pin auf der Karte
- Boss-Waffen am Heldenmodell in Set-Farbe (Mondklinge hellblau, Sandklinge gold, Blütenklinge rosa, Flammenschwert orange, Schattenklinge lila)
- Lernen: Falsch beantwortete Wörter kommen im Kampf bald noch einmal („Revanche“, bis zu 3 gemerkt, 60 % Chance pro Zug); das Vokabelfenster zeigt die „Sorgenkinder“ (am häufigsten falsch)
- Boss-Tod als Kinoszene: 3,2 s Kamerafahrt um den fallenden Boss mit Kinobalken, Zeitlupe und Todesanimation, danach erst das Siegfenster. Intro und Todesszene laufen nach echter Uhrzeit (bei niedriger Bildrate vorher zu langsam)
- Handy quer im Kampf: kompakte Kampfkarte, Hotbar/Knöpfe/Minimap ausgeblendet, alle Kampfknöpfe im Bild
- Finisher: Boss oder Häuptling unter 20 % HP → Wortkarte pulsiert rot, „FINISHER BEREIT“; das nächste perfekte Wort macht 3× Schaden mit Zeitlupe, Blitz und Banner (zählt in der Statistik)
- Nacht: Nebel 50 % dichter, alle 35–80 s ein fernes Wolfsgeheul (nicht im Kampf)
- Tod kostet 10 % der Münzen: Sie liegen als leuchtender Beutel am Sterbeort und lassen sich zurückholen (wird mitgespeichert, nur im selben Gebiet sichtbar)
- Elite-Gegner (jeder fünfte): 1,8× HP, 20 % größer, roter Ring, härtere Schläge, Beute (Großer Heiltrank, Schutzschild oder Stärketrank); Lebensbalken nutzt die echten Max-HP
- Combo-Banner bei 5, 10 und 15 Treffern in Folge („Im Fluss“, „Blutrausch“, „Raserei“)
- Quests, Tutorial, Startbildschirm und Brams Begrüßung im Wald sind düsterer formuliert (Kopfgelder, „Blut und Eisen“, „Grabräuber“; keine Emojis in Titeln)
- Kampfkamera weicht Baumkronen aus (Seitenwechsel oder höher) und bleibt über dem Boden
- Rüstungssets je Gebiet: Sand (Wüste), Blüten (Kirschen), Glut (Vulkan), Schatten (Festung, Gold-Seltenheit, +39 Verteidigung komplett). Der Häuptling des Gebiets lässt mit 50 % ein Teil fallen, der Händler hat stündlich ein Set-Teil im Sortiment (Schatten-Teile gegen Kristalle). Am Heldenmodell färben Set-Helm und Set-Brust Hut/Helm und Schild in der Set-Farbe (leicht glühend)
- Boss-Intro: 3,6 s Kamerafahrt um den Boss mit Kinobalken und Namensbanner (Level, Phasen), HUD ausgeblendet; kritische Treffer mit Zeitlupe, Blitz und stärkerem Wackeln
- Fehler behoben: Bei Zeitablauf feuerte der Wort-Timer bis zum nächsten Wort weiter (6–7 Treffer statt einem) – Grund für „Im Kampf gefallen“ mit vollen HP
- Tasten für alles: E benutzen, F Reittier, I Inventar, M Karte, B Emote, V Vokabeln, L Saison, Q Aufgabe, Esc schließt/Pause; Tastenchips auf den Knöpfen, Knöpfe und HUD-Panels im Glas-Look
- Gegner höherer Gebiete: größer (bis +36 %), Gefahrenring und Glühen in Gebietsfarbe, Angriffe in der Welt skalieren mit dem Gebiet (Schattenfestung ×2,4)
- Gebäude: Hütten mit Vordach, Laterne (Licht), Zaun, Fässern, Kiste, leuchtenden Fenstern; Ruinen mit Altar und drehendem Kristall, kopfloser Statue, umgestürzten Säulen, Bodenring
- Bram hat in jedem Gebiet einen eigenen Titel und Begrüßungstext (Karawanenführer, Tempelwächter, Aschewanderer, letzter Wächter)
- Heilung: außerhalb des Kampfes langsam (1,2 %/s), am Lagerfeuer schnell (8 %/s), sobald kein Gegner in 10 m ist; Spielstand lädt mit mindestens halben HP
- Alle fünf Gebiete nacheinander geladen und gesichtet: keine Fehler in der Konsole
- Anfang durchgespielt: Tutorial (7 Schritte), erster Kampf auf Level 1 gegen einen Troll-Krieger. Gegner in der Welt schlagen jetzt nur alle 1,6 s zu (vorher jede Sekunde – Level-1-Held war in 10 s tot)
- Handy quer (z. B. 844×390): Joystick, kompakte Hotbar, Aktionsknöpfe zweispaltig – nichts überlappt mehr mit der Minimap
- Ladehänger: beim Laden eines Gebiets kompiliert der Browser ca. 53 Shader-Programme (Intel-Laptop 20–40 s). Dafür bleibt jetzt der Ladebildschirm stehen, bis das Bild flüssig läuft, und nach „Spielen“ erscheint „Welt wird vorbereitet …“ statt eines eingefrorenen Bilds.

## Sonntag, 1. 11. – Tagesplan (Abgabetag)

1. **Julians Vokabeln** eintragen, sobald die Liste da ist (📚 Vokabeln → Liste einfügen, „de – en“ pro Zeile, Unit-Name). Danach Beispiel-Unit löschen (Unit-Filter → „Unit löschen“).
2. **Julian spielen lassen** (Handy quer oder PC, online-Adresse aus der README) und zuschauen: Wo hakt es? Steuerung, Tempo, Verständlichkeit der Texte. Notizen hier unten eintragen.
3. **Balance nach echtem Spiel**: Level 5 schlägt den Kerkermeister mit 5 richtigen Wörtern (60 Schaden/Treffer mit guter Waffe); Fehler kosten ~27 HP von 112. Falls zu leicht/schwer: Trefferschaden in `applied` bzw. Kerker-Faktor 1.8 anpassen.
4. **Online-Handy-Check**: auf dem echten Handy laden, Querformat, Gruft betreten, Schloss tippen (Tastatur über dem Fenster?).
5. **Feinschliff** nach Beobachtung; abends alles pushen, PLAN.md und Notizen aktualisieren.

## Freitag, 31. 10. – nachmittags dazu
- Balance-Test Level 5 vs. Kerkermeister: 5 Treffer à 60 (mit Boss-Waffe), kein Schaden bei schnellen richtigen Antworten – schaffbar, Fehler sind die Gefahr.
- Quellfall am Nordende des Flusses (−40/−72): Felswand aus Brocken, fallendes Wasser mit Streifen-Textur, Gischt-Sprites, Becken (groundY-Senke bei −40/−64), Kartenpin „Quellfall“.
- Kerkerwachen (dg-Gegner) fahl-grau mit rotem Glühen, Label „Kerkerwache“; Kerkermeister fast schwarz mit rotem Glühen. Kampf gegen den Kerkermeister lokal getestet (Banner, 150 Münzen, Phönix-Trank, Quest-Fortschritt).
- Gewölbe-Deko: roter Teppich zum Thron, vier Käfige mit Knochen, 14 Ketten an der Decke, Spinnweben in den Ecken, Schädelhaufen, zwei Banner, Goldtruhe hinter dem Thron; Minikarte zeigt im Gewölbe den Grundriss (Wände, Türen rot/grün, Ausgang).
- Wegweiser „Trollgewölbe →“ bei 20/14 neben der Falltür, Kartenpin „Trollgewölbe“ bei 22/10.
- Wahrzeichen-Ausbau: goldene Truhe am Wahrzeichen (außer Wald) mit geheimer Quest „Schatz am …“ (120/70 ×ZF, Glückstrank), Elite-Gegner der Zone stehen am Wahrzeichen (im Wald weiter an der Trollgrube), Bram erwähnt das Wahrzeichen solange die Entdecker-Quest offen ist, ensureState legt gruft/lmks an. Online-Stand 21:40 geprüft. In der Wüste getestet.
- Entdecker-System: Tabelle LMK (Wahrzeichen je Gebiet, Wald = Quellfall) → Quest „Entdecker: …“ in jedem Gebiet (Banner beim ersten Besuch, state.lmkFound/lmks gespeichert), Raute auf der Minikarte (blau = unentdeckt, gold = entdeckt), Trophäe „Entdecker (n/5)“ ab drei Gebieten; Finn nennt das Wahrzeichen mit Richtung, Mira nennt Trophäe und Gruft-Wächter des Gebiets. Titelflug auch im Vulkan und in der Schattenfestung (eigener Pfad über Lager, Krypta, Halle, Wahrzeichen).
- Wahrzeichen je Gebiet: Wüste Obeliskenfeld mit Sphinx (−70/−60), Kirschen Torii-Pfad mit Steinlaternen (30/−40 → 60/−90), Vulkan Obsidiannadeln mit Glut (−60/60), Schattenfestung Galgenfeld mit schwingenden Käfigen und Irrlichtern (−60/60; 60/60 lag im Lavasee). Alle mit Kartenpin, Vegetation per LM-Liste ausgeschlossen. Geheime Quest „Hinter dem Wasserfall“: Goldtruhe hinter dem Quellfall (−37/−72), +120 XP, 70 Münzen, Glückstrank. LEHRE: MeshStandardMaterial mit roughness .25 + metalness erzeugt NaN (Bloom färbt den ganzen Bildschirm weiß) – roughness ≥ .5 verwenden.
- Lagerbewohner: Mira die Schmiedin (Mage-Modell, bei 16/11,5) und Finn der Stallbursche (Rogue-Modell, bei −4,5/−15) stehen mit Idle-Animation und Namensschild im Lager; E = Spruch (je drei, rotierend, mit Hinweisen auf Krypta, Quellfall, Elite-Trolle). Radius 3,8 m, außerhalb der Schmiede-/Stall-Zonen.
- Gruft-Atmosphäre: 420 Staubpartikel schweben im Gewölbe (nur drinnen sichtbar), zwei Inschrift-Tafeln „Nur wer die Worte der Alten spricht, tritt ein“ neben dem ersten Gitter. README um Gruft, Geheimkammer, Dunkelwald ergänzt.
- Geheimkammer in jeder Gruft: Ostwand der Schatzkammer hat eine hohle Wandplatte mit Rissen (Tür mit Vokabel-Schloss „Geheimkammer“, senkrecht), dahinter 12×12-Raum mit Goldtruhe, Münzhaufen, zwei Fackeln. inDungeon() jetzt rechteckig (±63/±52), damit die Kammer dazugehört.
- Tod in der Gruft geprüft: Todesbildschirm, Münzbeutel bleibt am Sterbeort in der Gruft, Wiederbelebung am Lagerfeuer. Todesursache jetzt „Stachelfalle“/„Steinschlag“ statt englischer Schlüssel.
- Kampfkamera in der Gruft: sucht eine wandfreie Position (über der Schulter bevorzugt, dann seitlich, mit kürzeren Abständen), bleibt unter der Decke – vorher stand sie im Gang in der Wand.
- Handy quer geprüft: Schloss-Fenster, Boss-Auftritt und Kampf passen. Kampfkopf zeigt jetzt „Kerkermeister · Herr der Gruft“, Wachen „Kerkerwache · Troll-Krieger“, Elite „Elite · …“.
- Gruft-Trophäen: Sieg über den Gruft-Wächter setzt state.gruft[zone] (gespeichert); Trophäenwand listet „💀 Kerkermeister“ usw., daneben ein Schädel auf einem Pfahl je bezwungener Gruft (Augenfarbe je Gebiet).
- Bram erwähnt die Krypta im Gespräch (unter Siegel-Level: Warnung; ab Siegel-Level: Hinweis auf den Wächter; nach dem Sieg: Glückwunsch). Minikarte zeigt die Krypta als Quadrat (rot = versiegelt, gold = offen).
- Gruft-Deko je Gebiet: Wüste Sarkophage und Sandhaufen, Vulkan glühende Lavarisse und Glutbrocken, Kirschen Papierlaternen und Blütenblätter, Schattenfestung violette Kristalle. Fackeln heller (2.0/18 m), Himmelslicht im Gewölbe .4. Kirschen- und Schatten-Gruft geprüft.
- GRUFT IN JEDEM GEBIET: Tabelle DN (Name, Wächter, Wache, Wand-/Bodenfarbe, Fackelfarbe, Siegel-Level, Intro): Wald Trollgewölbe/Kerkermeister (Lvl 5), Wüste Pyramidengruft/Grabwächter (20), Kirschen Geisterschrein/Schreinwächter (40), Vulkan Lavastollen/Glutmeister (60), Schattenfestung Schattenkerker/Kerkerfürst (85). Krypta bei 27/17 überall, Quest „Herr der Gruft“ in jedem Gebiet (XP/Münzen ×ZF), Quellfall nur in Gebieten mit Fluss. Wüste und Vulkan geprüft.
- Krypta-Siegel: unter Level 5 rote Runen vorm Portal (drehen, pulsieren), E = „Das Siegel hält“; ab Level 5 verschwindet es mit Hinweis (state.sealBroken gespeichert). E-Radius 6,5 m. Quest-Text nennt Level 5.
- Gewölbe-Akustik (audio.js): tiefes Dröhnen (55/82 Hz), Tropfen alle 1–3 s, Kettenrasseln alle 4–11 s, Vögel/Grillen/Regen/Wind aus; im Dunkelwald leises Dröhnen und keine Vögel (tick bekommt `dungeon`, `dark`). Kein Regen, Schnee oder Blitz im Gewölbe.
- Dunkelwald um die Trollgrube: dunkler Nebel und gedimmtes Licht im Umkreis 62 m, 60 tote Bäume, dunkles Gras, grünes Glimmen aus dem Maul, 14 Nebelschwaden.
- Tagesaufgaben um Gewölbe erweitert (2 Schlösser öffnen, 1 Elite/Kerkerwache, Kerkermeister stürzen; Stats locks/kerker). Titelflug weicht auch der Krypta aus. Online-Check der veröffentlichten Version: lädt fehlerfrei.
- Kerkermeister hat einen Boss-Auftritt (Kinobalken, Kamerafahrt 3 s, Banner „KERKERMEISTER“, Brüllen); Titelflug weicht der Windmühle aus und blickt auf Lager, Windmühle und Hallenturm statt auf die Wasserfläche.
- Krypta-Eingang statt Falltür bei 27/17 (Front nach Westen, Ausgang landet bei 22,5/17, Bäume/Büsche im Umkreis ausgeschlossen): Sockel, Mauern, Dach, Säulen, dunkles Portal, Stufen, Schädel mit roten Augen, zwei Feuerschalen (E-Radius 3.8).
- Licht: Umgebungskarte (PMREM aus dem Himmel inkl. Sonne) war die Ursache für weiße Wände und beige Zäune – envDim .45 → .22 in refreshEnv. Tagessonne 1.35 (war 1.9), Palisade dunkler (0x47301c) – Zelte, Hallenwand und Zaun brannten mittags weiß aus.

## Freitag, 31. 10. – Tagesplan (große, sofort sichtbare Blöcke)

1. ✅ **Story-Intro** beim Start eines neuen Abenteuers: düstere Textsequenz mit Kamerafahrt („Die Schatten kommen …“), überspringbar.
2. ✅ **Dungeon „Trollgewölbe“** unter der Boss-Halle als eigenes Gebiet: Gänge mit Fackeln, Fallen (Bodenstacheln, einstürzende Decke), verschlossene Türen mit Vokabel-Schlössern, Truhen, Miniboss „Kerkermeister“, Ausgang zurück in den Wald. Zugang über eine Falltür in der Halle nach dem Waldtroll-Sieg.
3. ⏳ **Echte Vokabeln** (braucht Julians Liste): Julians aktuelle Unit eintragen (📚 Vokabeln → Liste einfügen, Format „der Wald – forest“ pro Zeile).
4. ✅ **Smoke-Test**: alle fünf Gebiete laden fehlerfrei (lokal), Handy quer geprüft; Boss-Kampf online bereits am 30.10. bestätigt. Dabei gefixt: Sonne mittags gedämpft, Kamera-Schutz gegen NaN beim Drehen des Handys.
5. ✅ **Kurzanleitung** für Julian (Tasten, Fähigkeiten, Gebiete, wo was ist) als README-Abschnitt.

## Damals offen – Reihenfolge bis Sonntag

1. **Freitag: Vokabeln.** Julians Englischbuch und aktuelle Unit eintragen (📚 Vokabeln → Liste einfügen). Ohne echte Wörter bleibt es ein Demo.
2. **Boss-Kämpfe:** alle fünf (Waldtroll, Sandwurm, Kirschgeist, Lavadrache, Ignatius mit 4 Phasen) bis zum Sieg getestet – Trophäen, Drops und Freischaltungen kommen an. Erledigt.
3. **Charakter-Farben.** Mit den KayKit-Modellen nur über Texturen möglich; vorerst stattdessen vier Helden zur Wahl.
4. **Online-Sicherung: erledigt.** Der Code liegt privat auf GitHub unter https://github.com/tbdwerk-alt-Julian/Julian-Vokabeltraining und wird nach jedem Commit hochgeladen.
5. **Handy außerhalb des WLANs: erledigt.** Das Spiel läuft öffentlich unter https://tbdwerk-alt-julian.github.io/Julian-Vokabeltraining/ – GitHub baut es nach jedem Push automatisch neu (Workflow `.github/workflows/pages.yml`, ca. 1 Minute). Das Repository ist dafür öffentlich. Vorbereitet: `npm run build` erzeugt den Ordner `dist/` (geprüft, Modelle laden), alle Pfade sind relativ, läuft also auch unter einem Unterordner wie GitHub Pages. Es fehlt nur noch ein Konto.
6. **Später:** Multiplayer per Link (Server nötig), Emotes, Freunde-Rangliste.

## Bekannte Grenzen (Stand 1. 11.)
- Browser begrenzt die Bildrate auf die Monitor-Hertz (60/144/240).
- Auf dem Intel-Laptop „Schön“, auf dem Gaming-PC „Sehr schön“ einstellen.
- Figuren sind Low-Poly (KayKit/Quaternius, frei nutzbar), kein Fotorealismus.
