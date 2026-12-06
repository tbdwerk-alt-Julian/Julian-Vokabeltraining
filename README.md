# VocabQuest

Vokabeltrainer als 3D-Abenteuer für PC, Handy und Tablet. Jedes richtige englische Wort ist ein Schlag, jeder Fehler kostet Leben.

**Online spielen:** https://tbdwerk-alt-julian.github.io/Julian-Vokabeltraining/

Am Handy im Querformat spielen. „Zum Home-Bildschirm hinzufügen“ macht daraus eine App.

Stand: 6. 12. 2026, das Spiel ist fertig. Was geprüft wurde, steht in [TESTBERICHT.md](TESTBERICHT.md), der Verlauf in [PLAN.md](PLAN.md), die ursprüngliche Idee in [KONZEPT.md](KONZEPT.md).

## Kurzanleitung für Julian

**Worum geht es?** Fünf Gebiete, fünf Bosse, am Ende Ignatius der Schattenkönig. Deine einzige Waffe sind Wörter: Im Kampf erscheint ein deutsches Wort, du tippst das englische. Richtig = Treffer, falsch = der Gegner trifft dich. Schnell antworten gibt mehr Schaden, Kombos (5, 10, 15 Treffer in Folge) noch mehr.

### Vokabeln

Taste **V** oder der Knopf „Vokabeln“ öffnet das Vokabel-Fenster. Es hat fünf Reiter.

| Reiter | Wofür |
|---|---|
| Liste | alle Wörter mit Sternen, Wort anklicken = bearbeiten, „Kopieren“ holt eine Unit als Text heraus |
| Units | Units an- und abschalten, einem Gebiet zuordnen, „Nur diese“ vor einer Arbeit |
| Wortpakete | neun fertige Pakete für Klasse 9 und 10, je 30 Wörter mit Beispielsatz |
| Hinzufügen | ein einzelnes Wort eintragen |
| Liste einfügen | eine ganze Liste aus dem Buch oder vom Lehrer hineinkopieren |

**Liste einfügen:** eine Vokabel pro Zeile, deutsch und englisch getrennt durch `-`, `=`, `;`, `:` oder Tab. Ein dritter Teil wird zum Beispielsatz.

```
der Wald - forest
gefährlich = dangerous
die Umwelt; environment; We must protect the environment.
```

Unit-Namen eintragen (zum Beispiel „Unit 3“) und auf **Einfügen** drücken. Danach sagt ein Bericht, wie viele Wörter neu sind, welche es schon gab und welche Zeilen nicht lesbar waren. Steht in der Liste Englisch vorne, merkt das Spiel das meistens selbst, sonst den Haken „Englisch steht vorne“ setzen.

**Vor einer Arbeit:** Reiter Units, bei der Unit der Arbeit auf „Nur diese“. Dann kommen im Kampf, an Stationen, Truhen und Schlössern nur diese Wörter dran.

**Üben ohne Kampf:** Taste **U**, der Runenstein im Lager oder „Üben“ im Vokabel-Fenster. Kein Zeitdruck, kein Schaden, am Ende „Fehler nochmal“.

**Sterne:** Jedes Wort sammelt bis zu drei Sterne. Ein Stern nach der ersten richtigen Antwort, zwei nach drei richtigen an drei verschiedenen Tagen, drei erst, wenn das Wort auch nach einer Pause noch sitzt. Den dritten Stern gibt es nur für getippte Wörter. Ein Fehler kostet einen Stern, und schwache Wörter kommen öfter dran.

**Kurse** (Einstellungen, Reiter Lernen, jederzeit umstellbar)

| Kurs | So läuft es |
|---|---|
| Grundkurs | Antwort aus vier Vorschlägen wählen (Tasten 1 bis 4, Klick oder Finger) oder tippen, mehr Zeit, Hinweise immer da |
| Erweiterungskurs | tippen, Zeitdruck, bekannte Wörter kommen auch als Satz mit Lücke, dafür 15 % mehr Erfahrung und bessere Chancen auf Boss-Waffen |

Im Erweiterungskurs gibt es „Sanft“ (kleiner Tippfehler zählt als normaler Treffer) und „Streng“ (Tippfehler zählt als falsch).

### Steuerung am PC

| Taste | Was passiert |
|---|---|
| W / S, A / D | laufen, drehen, Shift = rennen |
| Maus ziehen | Kamera drehen |
| E | benutzen: Gegner angreifen, mit Bram reden, Truhen, Händler, Gruft, Vokabel-Schlösser |
| Leertaste | Ausweichrolle |
| 1 bis 9 | Schnellleiste: Tränke, Waffen. Im Grundkurs wählen 1 bis 4 die Antwort |
| I / V / U / K / M / Q / L | Inventar, Vokabeln, Üben, Fähigkeiten, Karte, Aufgabe, Saison |
| B / T / G / H | Gesten |
| F | Reittier auf- und absteigen |
| Esc | Pause, Fenster schließen |
| Enter | im Kampf Antwort abschicken |

Ein Controller geht auch: Stick = laufen, A = Rolle, X = benutzen, Y = Inventar. Vokabeln werden trotzdem getippt oder im Grundkurs angeklickt.

**Handy:** quer halten. Joystick links, Knöpfe rechts, über den Bildschirm wischen dreht die Kamera. Im Hochformat erscheint der Hinweis „Bitte Handy drehen“.

### Was lohnt sich?

- **Bram im Lager (E):** gibt Quests und zahlt für Köpfe. An der **Kopfgeldtafel** daneben gibt es eine Tagesaufgabe pro Tag.
- **Elite-Gegner** (roter Ring) sind zäher, geben aber mehr Erfahrung, mehr Münzen und bessere Beute.
- **Gruft in jedem Gebiet:** Eingang östlich vom Lager, dem Wegweiser folgen. Das Siegel bricht im Wald ab Level 5, in der Wüste ab 20, bei den Kirschen ab 40, im Vulkan ab 60, in der Schattenfestung ab 85. Drinnen drei Gitter mit Vokabel-Schloss, Stachelfallen, Wachen, eine Geheimkammer hinter einer rissigen Wand und ganz hinten der Herr der Gruft (Phönix-Trank und 150 Münzen). Das grüne Podest am Eingang und am Ende führt wieder hinaus.
- **Wahrzeichen:** Quellfall, Obeliskenfeld, Torii-Pfad, Obsidiannadeln und Galgenfeld. Auf Karte (M) und Minikarte markiert, von Elite-Gegnern bewacht, mit goldener Truhe und geheimer Quest.
- **Runensplitter:** zehn je Gebiet. Lumi leuchtet violett, wenn einer in der Nähe ist. Alle zehn eines Gebiets schalten im Stall ein Fell für das Reittier frei.
- **Fähigkeiten (K):** ein Punkt pro Level, zehn Fähigkeiten, 99 Stufen. Klinge, Panzer und Verstand zuerst, Zähigkeit und Meisterschaft für die langen Level.
- **Ausrüstung:** Jedes Rüstungsteil und jede Trophäe gibt es nur einmal. Findest du etwas doppelt, wird es zu Münzen.
- **Schmiedin Mira:** härtet die Waffe für Münzen. Aus den vier Boss-Trophäen schmiedet sie eine legendäre Klinge.
- **Händler** kommt zur vollen Stunde ins Lager, **Truhen** füllen sich um Mitternacht neu, goldene Truhen am Montag, das **Lagerfeuer** heilt schnell und ist Schnellreisepunkt.
- **Bosse** warten hinter dem Tor: Wald ab Level 10, Wüste 25, Kirschen 50, Vulkan 75, Schattenfestung 100. Sie haben Phasen und treffen hart, also erst mit sicheren Wörtern hineingehen.
- **Nach dem Tod** bleiben 10 % der Münzen als Beutel am Sterbeort liegen. Hol ihn dir zurück.
- **Nach Ignatius** läuft der Abspann mit deiner Bilanz. Er lässt sich später über Pause, Statistik noch einmal ansehen, und die Welt bleibt offen.

### Spielstand und Sicherung

Der Spielstand liegt im Browser, drei Plätze. Handy und PC haben getrennte Spielstände. Auf dem Startbildschirm gibt es **Sicherung**: „Sicherung speichern“ schreibt Spielstände, Vokabeln und Einstellungen in eine Datei, „Sicherung einspielen“ holt sie auf einem anderen Gerät oder nach dem Leeren des Browsers zurück.

## Starten

```bash
npm install
npm run dev
```

Dann im Browser `http://localhost:5173` öffnen.

| Befehl | Wirkung |
|---|---|
| `npm run dev` | Entwicklungsfassung auf Port 5173, sichert Spielstände zusätzlich in `saves/spielstand.json` |
| `npm test` | 61 Tests für Regeln und Vokabel-Logik |
| `npm run build` | gebaute Fassung im Ordner `dist/` |
| `npm run preview` | gebaute Fassung lokal ansehen |

Veröffentlicht wird von selbst: Jeder Push auf `main` baut das Spiel über `.github/workflows/pages.yml` neu, nach etwa einer Minute ist es online. Der Startbildschirm zeigt oben den Stand der Fassung.

## Handy-Test im Heimnetz

1. Handy und PC ins gleiche WLAN.
2. `npm run dev` starten. Vite zeigt eine Zeile `Network: http://192.168.x.x:5173/`. Diese Adresse am Handy öffnen.
3. Fragt Windows nach einer Firewall-Freigabe für Node.js: „Zulassen“ im privaten Netzwerk.
4. Am Handy im Browser-Menü „Zum Home-Bildschirm hinzufügen“ wählen. Danach startet VocabQuest wie eine App im Vollbild.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seite mit HUD, Menüs und allen Fenstern |
| `src/main.js` | das Spiel: Welt, Figuren, Steuerung, Kampf, Quests, Fenster |
| `src/graphics.js` | Himmel, Licht, Wetter, Nachbearbeitung |
| `src/audio.js` | Musik und Geräusche, im Browser erzeugt |
| `src/assets.js` | Laden der 3D-Modelle |
| `src/vocab.js` | Vokabeln, Units, Sterne, Einfügen von Listen |
| `src/packs.js` | die neun Wortpakete |
| `src/rules.js` | Spielregeln ohne Grafik: Erfahrungskurve, Boss-Beute, Fähigkeiten, Runensplitter |
| `src/save.js` | Spielstände im Browser |
| `tests/run.mjs` | Tests zu `rules.js` und `vocab.js` |
| `public/` | Modelle, Icons, Service Worker, App-Manifest |

## Grafik

Himmel mit Atmosphäre, Wolken, Sonne, Mond und Sternen, Tag-Nacht-Wechsel (ein Tag dauert 25 Minuten, in den Einstellungen auf Tag, Abend oder Nacht festlegbar), Bloom, Kantenglättung, Farbkorrektur, Wetter mit Regen, Sturm und Schnee. Vier Qualitätsstufen: Niedrig, Mittel, Schön, Sehr schön. Auf dem Intel-Laptop passt „Schön“, auf dem Gaming-PC „Sehr schön“. Die Figuren sind freie Low-Poly-Modelle von KayKit und Quaternius.

## Bewusst nicht enthalten

Diese Punkte aus dem Konzept brauchen einen Server oder sind sehr groß und fehlen deshalb:

- Multiplayer per Einladungslink
- Freundesliste und Rangliste
- Erinnerungen als Push-Nachricht
- der freie Charakter-Editor (stattdessen vier Helden zur Wahl, Rüstungen färben das Modell)
- frei belegbare Tasten
