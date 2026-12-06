# VocabQuest – Testbericht vom 6. 12. 2026

## Kurzfassung

Am 6. 12. 2026 wurde das ganze Spiel einmal vollständig durchgegangen, in allen fünf Gebieten und in beiden Kursen. Alle geprüften Funktionen laufen, die Konsole bleibt ohne Fehler. Unterwegs wurden rund 40 Fehler und Lücken gefunden und behoben, sie stehen weiter unten.

| Prüfung | Ergebnis |
|---|---|
| Automatische Tests (`npm test`) | 61 von 61 bestanden |
| Code-Prüfung mit ESLint | keine unbekannten Namen, keine neuen Befunde |
| Bauen (`npm run build`) | läuft durch |
| Gebaute Fassung im Browser | Start, neues Abenteuer, Intro, Tutorial, Kampf, Speichern und Laden ohne Fehler |
| Entwicklungsfassung im Browser | alle Funktionen der Tabelle unten |
| Handy quer (Emulation 740×360, Touch) | Bedienung und alle Fenster passen ins Bild |

## So wurde geprüft

- **Im Browser, Fenster 1024×768, Tastatur.** Ein Prüfskript drückt Tasten, klickt Knöpfe, liest Texte vom Bildschirm und führt Kämpfe mit richtigen, falschen und zu späten Antworten.
- **Abkürzungen im Test.** Orte wurden angesprungen statt abgelaufen, Level für die späten Gebiete per Skript gesetzt. Die Regeln dahinter (Tore, Siegel, Freischaltungen) wurden dabei mit zu niedrigem und mit passendem Level geprüft.
- **Handy.** Emulation eines Android-Handys im Querformat mit Finger-Eingabe, dazu das Hochformat.
- **Gebaute Fassung.** `npm run build`, danach über `npm run preview` im Browser gespielt.
- **Alter Spielstand.** Julians Spielstand vom 31. 10. (Held, Level 14) wurde mit der fertigen Fassung geladen.

## Geprüfte Funktionen

### Start, Spielstand, Sicherung

| Funktion | Ergebnis |
|---|---|
| Startbildschirm mit Titelflug, Stand der Fassung, drei Spielständen | in Ordnung |
| Neues Abenteuer: Name, vier Helden, Kurs, Modus, Reittier | in Ordnung |
| Intro mit Überspringen, Tutorial mit sieben Schritten, in beiden Kursen | in Ordnung |
| Speichern von Hand und von selbst, Laden, Wechsel zwischen Spielständen | in Ordnung |
| Spielstand löschen mit zwei Klicks, Meldung bei drei belegten Plätzen | in Ordnung |
| Alter Spielstand von Oktober: Level, Münzen, Fähigkeiten, Ausrüstung, neue Erfahrungskurve | in Ordnung, doppelter Helm wurde zu 48 Münzen |
| Sicherung speichern, falsche Datei ablehnen, Sicherung einspielen mit Rückfrage | in Ordnung |
| Einstellungen in allen fünf Reitern, bleiben nach dem Neuladen erhalten | in Ordnung |

### Vokabeln und Lernen

| Funktion | Ergebnis |
|---|---|
| Liste: suchen, nach Unit filtern, Wort bearbeiten, Wort löschen, Unit löschen mit zwei Klicks | in Ordnung |
| Units an- und abschalten, einem Gebiet zuordnen, „Nur diese“, „Alle aktivieren“ | in Ordnung |
| Wortpakete laden und wieder entfernen | in Ordnung |
| Einzelnes Wort hinzufügen, auch mit zwei Schreibweisen (colour/color) | in Ordnung |
| Liste einfügen mit allen Trennzeichen, Bericht, Erkennung „Englisch steht vorne“ | in Ordnung |
| Unit kopieren, auch wenn der Browser die Zwischenablage sperrt | in Ordnung |
| Üben ohne Kampf über U, Runenstein, Pause und Vokabel-Fenster, „Fehler nochmal“ | in Ordnung |
| Grundkurs: vier Antworten zur Wahl, Tasten 1 bis 4, Hinweis streicht zwei Antworten | in Ordnung |
| Erweiterungskurs: tippen, Zeitdruck, Lückentext, Modus Sanft und Streng, 15 % mehr Erfahrung | in Ordnung |
| Antwortprüfung: Tippfehler, zweite Schreibweise, „to“ und „the“ dürfen fehlen | in Ordnung |
| Sterne, Bonus beim ersten Stern, Revanche für falsche Wörter, Sorgenkinder | in Ordnung |
| Tasten bleiben stumm, solange in ein Textfeld getippt wird | in Ordnung |

### Kampf

| Funktion | Ergebnis |
|---|---|
| Kritischer Treffer, normaler Treffer, Tippfehler, falsche Antwort, Zeitablauf | in Ordnung |
| Hinweis, Ausweichrolle, Flucht, Combo-Banner, Finisher | in Ordnung |
| Mehrfaches Enter gibt nur einen Treffer, leeres Enter zählt nicht | in Ordnung |
| Sieg mit Erfahrung, Münzen, Beute je Gebiet, Level-Aufstieg bis 100 | in Ordnung |
| Tod, Phönix-Trank, Wiederbeleben am Lagerfeuer, Münzbeutel zurückholen | in Ordnung |
| Tränke und Kräfte, Waffenwechsel über die Schnellleiste | in Ordnung |

### Welt, in allen fünf Gebieten

| Funktion | Ergebnis |
|---|---|
| Laufen, Rennen, Rolle, Reiten, Schwimmen, Gesten | in Ordnung |
| Krieger, Wichte, Häuptling und Elite-Gegner je Gebiet, mit richtigem Namen und Lohn | in Ordnung |
| Gegner halten Abstand zum Lager, der Häuptling steht dort, wo die Quest ihn nennt | in Ordnung |
| Truhen und goldene Truhen mit Vokabel-Schloss, Stationen | in Ordnung |
| Truhen und Stationen füllen sich um Mitternacht, goldene Truhen am Montag, im Spiel und beim Laden | in Ordnung |
| Wahrzeichen mit Entdecker-Quest, Wächtern und geheimer Quest | in Ordnung |
| Zehn Runensplitter je Gebiet, Lumi leuchtet violett, Fell als Belohnung | in Ordnung |
| Gruft: Siegel nach Level, drei Schlösser, Fallen, Wachen, Geheimkammer, Herr der Gruft, beide Ausgänge | in Ordnung |
| Boss-Tor nach Level, alle fünf Bosse bis zum Sieg, Ignatius mit vier Phasen | in Ordnung |
| Trophäe, Boss-Waffe, Freischalten des nächsten Gebiets, Schattenfestung erst ab Level 100 | in Ordnung |
| Abspann nach Ignatius, später über die Statistik | in Ordnung |

### Lager und Fenster

| Funktion | Ergebnis |
|---|---|
| Bram: Quests annehmen, Fortschritt, abgeben, Hinweise | in Ordnung |
| Kopfgeldtafel: Tagesaufgabe wählen, erfüllen, Lohn abholen | in Ordnung |
| Händler mit Tränken, Kräften und Rüstung, Besitz wird erkannt | in Ordnung |
| Schmiede mit Waffenstufen und legendärer Klinge aus vier Trophäen | in Ordnung |
| Stall: Reittier trainieren, Felle anlegen | in Ordnung |
| Mira, Finn, Runenstein, Lagerfeuer mit Heilung und Schnellreise | in Ordnung |
| Inventar: Rüstung anlegen und ablegen, Tränke benutzen, doppelte Teile werden zu Münzen | in Ordnung |
| Fähigkeitsbaum: zehn Fähigkeiten, alle 99 Stufen gekauft | in Ordnung |
| Saison-Pass, Login-Ring mit 15 Minuten Spielzeit, Statistik, Pause-Menü | in Ordnung |
| Weltkarte: Reisen, gesperrte Gebiete, Status je Gebiet, Runensplitter-Zähler | in Ordnung |

### Handy im Querformat

| Funktion | Ergebnis |
|---|---|
| Leisten, Schnellleiste, Knöpfe und Minikarte im Bild | in Ordnung nach Korrektur |
| Alle Fenster, auch Saison-Pass mit Scrollen | in Ordnung nach Korrektur |
| Kampf mit Antwort-Knöpfen, Siegfenster | in Ordnung |
| Steuerknüppel, Knopf „Benutzen“, Startbildschirm | in Ordnung |
| Hochformat zeigt „Bitte Handy drehen“ | in Ordnung |

## Gefunden und behoben

**Lernen**
- Units ließen sich nicht abwählen, obwohl die Anleitung es behauptete. Jetzt gibt es an, aus, Gebiet und „Nur diese“.
- Der Grundkurs versprach Auswahl-Antworten, hatte aber keine. Der Erweiterungskurs hatte keine Lückentexte.
- Ohne Julians eigene Liste gab es nur 40 Beispielwörter. Jetzt liegen neun Pakete mit 270 Wörtern bei.
- Üben ging nur im Kampf und an Stationen. Jetzt gibt es das Üben ohne Kampf.
- Bei der Karte „Neues Wort“ schloss Esc das Fenster dahinter und ließ die Karte stehen. Jetzt will die Karte erst bestätigt werden, Enter und Leertaste gehen immer.
- Beim Einfügen fehlte die Rückmeldung, was übernommen wurde.
- Der Stern-Bonus ließ sich mehrfach holen, indem man einen Stern verlor und wieder gewann.
- Ein Wort galt als doppelt, auch wenn es in einer anderen Unit stand.

**Kampf**
- Mehrfaches Enter gab mehrere Treffer mit einem Wort.
- An der Station übersprang doppeltes Enter ein Wort.
- Tränke wurden verbraucht, auch wenn sie nichts bewirkten. Der Phönix-Trank wirkt jetzt von selbst.
- Die Rückmeldung zeigte „colour/color“ roh an statt einer Schreibweise.

**Welt und Belohnungen**
- In Wüste, Kirschen, Vulkan und Schattenfestung hieß die Beute überall „Fell“ und der Text „Fell abgezogen“.
- Elite-Gegner und Gruftwachen gaben denselben Lohn wie einfache Gegner, der Herr der Gruft hieß im Siegfenster wie ein Krieger.
- Der Häuptling stand im Vulkan und in der Schattenfestung nicht dort, wo die Quest ihn nannte.
- Gegner liefen bis ins Lager.
- Am Einstieg der Gruft lag ein Sandhaufen im Weg, und von dort führte kein Weg zurück nach oben.
- Die Station im Lager war mit E nicht erreichbar, weil ein anderes Ziel Vorrang hatte. E wählt jetzt immer das nächste Ziel.
- Quest-Belohnungen hatten Kommazahlen, Münzen ebenso.
- Quests zählten nicht, wenn die Bedingung schon vor dem Annehmen erfüllt war.
- Trophäen und Rüstungsteile ließen sich mehrfach sammeln, der Händler verkaufte Teile, die man schon hatte.
- Die Boss-Waffe hing nur am Zufall. Jetzt kommt sie spätestens nach einer festen Zahl von Siegen.
- Nach dem Sieg über Ignatius passierte nichts weiter. Jetzt gibt es den Abspann.
- Der Fähigkeitsbaum hatte 15 Stufen für 99 Level. Jetzt sind es zehn Fähigkeiten mit 99 Stufen.

**Spielstand**
- Quests, Truhen, Stationen und Boss-Tor wurden nur für das zuletzt gespielte Gebiet gemerkt. Jetzt hat jedes Gebiet eigene Daten.
- Geöffnete Truhen blieben für immer leer. Jetzt füllen sie sich täglich, goldene wöchentlich.
- Einstellungen gingen beim Neuladen verloren.
- Ein neues Abenteuer hätte bei drei belegten Plätzen einen Spielstand überschreiben können. Jetzt kommt eine Meldung.
- Es gab keinen Weg, Spielstände auf ein anderes Gerät mitzunehmen. Jetzt gibt es die Sicherungsdatei.
- Alte Spielstände: besiegte Bosse fehlten in der Statistik.

**Texte und Anzeige**
- „Das Obsidiannadeln liegt“ und ähnliche Grammatikfehler bei den Wahrzeichen.
- Tagesaufgaben und Statistik sprachen in jedem Gebiet von Trollen.
- Die Weltkarte zeigte bei jedem Gebiet denselben festen Text.
- Tasten wie I oder M lösten aus, während man in ein Textfeld tippte.
- Die Anzeige des Kamera-Abstands passte nicht zum Regler, einige Erklärtexte in den Einstellungen waren veraltet.
- Handy quer: Lebensleiste, Schnellleiste und untere Knöpfe lagen außerhalb des Bildes, der Saison-Pass ließ sich nicht scrollen.

## Nicht geprüft

- **Echtes Handy und Tablet.** Geprüft wurde die Emulation im Browser. iPhone mit Safari und ein echtes Android-Gerät stehen aus.
- **Controller.** Die Belegung ist eingebaut, wurde in dieser Runde aber nicht mit einem Gerät geprüft.
- **Ton nach Gehör.** Geprüft ist nur, dass Musik und Geräusche keine Fehler auslösen.
- **Bildrate auf den Zielgeräten.** Der Stand vom Oktober, etwa 45 Bilder pro Sekunde auf dem Intel-Laptop bei „Schön“, wurde nicht neu gemessen.
- **Durchspielen von Hand.** Von Level 1 bis 100 sind es rechnerisch 20 bis 25 Stunden. Die Balance der späten Gebiete ist berechnet und mit gesetztem Level angespielt, nicht am Stück erspielt.
- **Sterne über echte Tage.** Die Regel für zwei und drei Sterne ist durch automatische Tests mit gestellten Tagen gedeckt, nicht durch echtes Warten.
- **Saisonwechsel** nach vier Wochen.
- **Login-Bonus an einem Wochentag.** Der Prüftag war ein Sonntag, da zählen die 15 Minuten, aber nicht für die Serie.

## Bewusst nicht enthalten

Multiplayer, Freundesliste mit Rangliste, Erinnerungen als Push-Nachricht, der freie Charakter-Editor und frei belegbare Tasten. Die ersten drei brauchen einen Server, die anderen beiden sind eigene große Bausteine.

## Tests wiederholen

```bash
npm test
npm run build
```

Die Tests decken Erfahrungskurve, Antwortprüfung, Sterne, Einfügen von Listen, Units, Wortpakete, Lückentexte, Auswahl-Antworten, Boss-Beute, Tages- und Wochenzähler, Fähigkeiten und Runensplitter ab.
