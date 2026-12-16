# SMiLeH Modul-Check – lokaler Test

## Dateien

- `index.html`: Oberfläche, Navigation, lokale Speicherung und Export.
- `framework.mjs`: gemeinsame Fragen, Definitionen, Auswertungsauftrag und Positivliste der KI-Daten. Änderungen hier werden von Oberfläche und Backend verwendet.
- `server.mjs`: lokaler Node.js-Webserver und Verbindung zur GWDG.
- `smileh-logo.png`: unveränderte bereitgestellte Logodatei.

Die bisherige `.env` mit `GWDG_API_KEY` und `GWDG_MODEL` bleibt unverändert. Sie gehört nicht ins Repository.

## Start

Im Projektordner den bisherigen Server mit Strg + C stoppen. Anschließend:

```powershell
node --env-file=.env server.mjs
```

`http://localhost:3000` öffnen und mit Strg + F5 neu laden. Nicht zwischen localhost und 127.0.0.1 wechseln, wenn dieselben lokalen Eingaben verwendet werden sollen.

## Datenschutzseite

Die erste Seite ist ausdrücklich ein lokaler Testentwurf. Sie enthält KEINE fertige Datenschutzerklärung oder rechtliche Einwilligung. Die Checkbox bestätigt nur die Kenntnisnahme des lokalen Testhinweises. Vor einer Veröffentlichung sind Text, Rechtsgrundlage, gegebenenfalls Einwilligungen sowie deren technische Umsetzung abzustimmen. Nur fiktive Angaben zum Test verwenden.

## Datenübermittlung

Die Raute ◇ wird aus derselben Felddefinition erzeugt, die das Datenpaket steuert. Modulname, Hochschule, lokale Testbestätigung, Navigationsstand und technische Speicherinformationen werden nicht an das Modell übermittelt. Nur markierte sichtbare Kontextangaben, Auswahlantworten und Erläuterungen zu T1–T5 werden verwendet. Verborgene Folgefelder werden nicht gesendet. Weitere fachliche Angaben sind enthalten.

Das Backend wendet unabhängig vom Browser erneut eine Positivliste an und ergänzt die festen Definitionen. Die ausgehenden Daten sind auf der Ergebnisseite unter „Diese Angaben werden übermittelt“ einsehbar. Auch der manuelle Auswertungsauftrag enthält nur diese Daten.

Keine Namen oder vertraulichen Angaben in Freitexten eintragen.

## Auswertungslogik

T1–T5 entsprechen den Kandidaten aus dem übergebenen deutschen Framework. Die Auswahlantworten werden ohne Punktescore oder Eignungsschwelle als „Anknüpfungspunkte erkennbar“, „Noch zu klären“ oder „Derzeit nicht erkennbar“ dargestellt. T3 wird nicht automatisch ausgenommen.

Die KI ergänzt je Bedingung höchstens einen kurzen Satz und am Ende eine knappe Gesamteinschätzung für ein anschließendes Gespräch. Kein fertiges Spielkonzept, keine ausführliche Beratung. Ergebnisse werden auf fünf eindeutige IDs und ihre Länge geprüft. Widersprüche sind als Klärungsbedarf zu benennen; die Auswahlantworten werden nicht überschrieben.

## Vorhandene Eingaben

Die neue Fassung verwendet den Speicher `smileh-modul-check-v2`. Der frühere Speicher `smileh-v1` wird weder verändert noch gelöscht. Beim ersten Start werden nur passende Kontexttexte übernommen. Alte Ja/Nein-Antworten und alte Erläuterungen werden wegen der veränderten Fragestellungen nicht als neue Antworten interpretiert.

## Kurz testen

1. Lokalen Testhinweis bestätigen, Einführung ansehen.
2. Modul, Rahmenbedingungen und eine fachliche Aufgabe beschreiben.
3. T1–T5 beantworten, auch „noch nicht einschätzbar“ ausprobieren.
4. Datenvorschau prüfen: Modulname und Hochschule fehlen dort.
5. Auswertung ausdrücklich starten und auf Kürze, Bezug zum Modul sowie erfundene Angaben prüfen.
6. Lernziel ändern: alte KI-Auswertung wird nicht mehr angezeigt.
7. Modulname ändern: lokale Beschriftung ändert sich, die fachliche Auswertung bleibt gültig.
8. PDF und Export prüfen; Angaben nach Neuladen kontrollieren.

Automatisierte Funktions- und Darstellungstests verwenden simulierte KI-Antworten. Die Antwortqualität des gewählten GWDG-Modells muss zusätzlich live mit fiktiven Modulen geprüft werden.

Der Server bindet weiterhin nur an 127.0.0.1. Diese Fassung ist nicht als öffentlich zugänglicher Produktionsdienst eingerichtet.
