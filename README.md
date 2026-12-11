# SMiLeH Transfer Guide – technische Übergabe (V3.0)

## Start und Hosting
`index.html` ist die unveränderte finale Arbeitsfassung V3.0. CSS und JavaScript sind vollständig eingebettet. Es gibt keine externen Bibliotheken, Bilder oder Build-Abhängigkeiten. Die Datei kann direkt geöffnet oder als statische Website bereitgestellt werden. Für die Mikrofonfunktion HTTPS und einen kompatiblen Browser verwenden. Lokal zum Testen: `python -m http.server 8000` im Paketordner, dann http://localhost:8000 öffnen.

## Orientierung im Quellcode
- `T`: Definitionen, Make-or-Buy-Beispiele, Leitfragen und Handlungsoptionen.
- `fields`, `placeholders`, `field()`: Eingabefelder für Lehrkontext und qualitative Angaben.
- `s`, `fresh()`, `save()`, `set()`: Zustand und lokale Speicherung (Schlüssel `smileh-v1`, auch in älteren Versionen verwendet).
- `speak()`: Browser SpeechRecognition / webkitSpeechRecognition, deutsch; hängt Transkript an das Feld an. Keine KI-Glättung.
- `status()`, `active()`, `overall()`, `advice()`: regelbasierte Bewertung; T3 ist bedingt notwendig.
- `payload()`: vollständige Angaben für die Auswertung; `exportAI()`: Textdatei mit Auftrag und JSON.
- `render()`: neun Schritte und Ergebnisansicht; `print()`: Browser-Druck/PDF.

## Gewünschte Erweiterung
Siehe KI_Integration.md. Die fachliche Benutzerführung und die bestehenden Fragen/Beispiele sollen erhalten bleiben. Die KI soll T1–T5 nicht während der Beantwortung inhaltlich kommentieren.

## Stand und Prüfung
Die HTML-Datei ist unverändert. Kein Backend, kein API-Schlüssel, keine automatische KI-Auswertung enthalten. Die Browser-Spracherkennung kann einen externen Dienst des Browseranbieters verwenden. Syntaxprüfung des eingebetteten JavaScript; kein vollständiger Browser-, Mikrofon- oder Integrationstest. Die Bewertungslogik ist eine konzeptionelle Arbeitsfassung.
