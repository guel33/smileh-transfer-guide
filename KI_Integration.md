# KI-Anbindung des SMiLeH Modul-Checks

Stand: 15.12.2026. Diese Anforderungen ersetzen für die neue Fassung die frühere Transfer-Guide-Logik.

## Zweck

Erste Orientierung, ob ein Modul oder Teilbereich Anknüpfungspunkte für ein digitales simulationsbasiertes SMiLeH-Planspiel bietet. Keine endgültige Eignungsbewertung, kein Design-Workshop und keine lange didaktische Beratung. Die fünf Transferbedingungen sind noch zu validierende Kandidaten aus dem übergebenen Framework.

## Gemeinsames Schema

`framework.mjs` enthält Definitionen und Antwortmöglichkeiten für T1–T5, die Feldklassifizierung `ai`, die Datenpositivliste und den festen KI-Auftrag. Keine automatische Ausnahme für T3; keine additive Punktzahl oder Eignungsschwelle. Die Auswahlantworten bleiben maßgeblich für die angezeigten Einzelstatus, konkrete Widersprüche werden im Kurztext benannt.

## Schnittstelle

POST `/api/transfer-summary`

Eingabe: `{version, context, conditions:[{id, answer, note}]}`. Das Backend akzeptiert nur die aktuelle Version, fünf eindeutige IDs T1–T5 und bekannte Antwortwerte. Unmarkierte Metadaten und zusätzliche Kontextfelder werden entfernt.

Ausgabe: `{conditions:[{id, status, rationale}], overall}`. Status stammen serverseitig aus den Auswahlantworten, nicht aus Modellbehauptungen. `rationale` höchstens 220 Zeichen pro Bedingung, `overall` höchstens 550 Zeichen. Die KI erhält feste fachliche Definitionen und nur die bereinigten Antworten. Ihr Auftrag verlangt höchstens etwa 200 Wörter insgesamt.

Die Auswertung erfolgt ausschließlich auf ausdrückliche Anforderung. Die Vorschau und der manuelle Export nutzen dieselbe Datenpositivliste. Markierte Zusatzangaben sind enthalten. Modulname, Hochschule und Testbestätigung bleiben lokal. Geänderte übermittlungsrelevante Angaben machen frühere Ergebnisse ungültig. Textausgaben werden escaped, niemals als ausführbares HTML eingesetzt.

## Texteingabe

Die Eingabe erfolgt ausschließlich per Tastatur. Eine Diktierfunktion oder sprachliche KI-Glättung ist nicht enthalten. Während des Fragebogens erfolgt keine inhaltliche KI-Beratung.

## Betrieb

GWDG-Schlüssel und Modell-ID ausschließlich in lokaler `.env` beziehungsweise späterer Serverkonfiguration. Node.js 22 oder neuer. Statische Dateien werden nur über eine feste Positivliste ausgeliefert. `.env` und Serverquelltext sind nicht abrufbar.

Datenschutzerklärung und gegebenenfalls erforderliche Einwilligungen fehlen noch. Der sichtbare erste Schritt enthält lediglich einen explizit gekennzeichneten lokalen Testhinweis. Vor öffentlichem Betrieb sind Datenschutz, Zugangsschutz, Limits und Hosting gesondert einzurichten.
