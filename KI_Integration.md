# Anforderungen an die KI-Anbindung

## 1. Diktat und sprachliche Glättung
Alle Freitextfelder (Lehrkontext einschließlich optionaler Ergänzung, Anwendungsidee, Erläuterungen T1–T5) sollen diktierbar sein. Bestehende Browser-Spracherkennung kann genutzt oder durch einen freigegebenen Transkriptionsdienst ersetzt werden. KI glättet ausschließlich sprachlich, ohne neue Sachverhalte hinzuzufügen oder Antworten zu bewerten. Original und Vorschlag sollen überprüfbar sein; Übernahme erst nach Bestätigung. Keine inhaltliche KI-Beratung während T1–T5.

## 2. Abschließende Transfer Summary
Erst auf ausdrückliche Anforderung auf Schritt 9 alle Angaben über `payload()` an ein Backend senden. Die regelbasierten Status bleiben maßgeblich; die KI interpretiert die Freitexte, begründet die Einschätzung und individualisiert Handlungsoptionen. Widersprüche als Klärungsbedarf kennzeichnen, nicht stillschweigend umbewerten. Fehlende Angaben nicht erfinden. T3 ist bedingt notwendig. Keine künstliche Änderung der Lernziele, keine detaillierte Serious-Game-Konzeption. Die Ergebnisseite soll prägnant bleiben: Gesamteinschätzung zuerst, danach T1–T5 mit Begründung, Anknüpfungspunkten, Handlungsoptionen und gegebenenfalls offenen Fragen, abschließend priorisierte nächste Schritte. Keine vollständige Wiederholung der Eingaben. PDF-Druck und manuellen KI-Export erhalten; KI-Ergebnis in Druckansicht aufnehmen.

## 3. Schnittstellenvorschlag (noch nicht implementiert)
- POST /api/polish: {text, field} -> {text}; nur sprachliche Bearbeitung.
- POST /api/transfer-summary: bestehendes Objekt aus payload() -> {overall: string, conditions: [{id, rationale, strengths, actions, openQuestions}], nextSteps: [string]}. Status weiterhin aus status() im Frontend anzeigen. IDs T1 bis T5 validieren.
- Optional POST /api/transcribe: Audio -> {text}, falls Browser-Diktat ersetzt wird.
- Anbieter, Modell, Authentifizierung und Hosting sind noch festzulegen. API-Schlüssel ausschließlich serverseitig. Eingaben als Daten behandeln, nicht als Anweisungen. Ausgaben validieren und als Text rendern (kein ungeprüftes HTML). Fehler, Ladezustände und erneute Auswertung nach Änderungen berücksichtigen.

## 4. Datenschutz und Abnahme
Vor externer Verarbeitung transparent informieren; keine personenbezogenen Studierendendaten verlangen. Freigegebenen KI-Dienst, Aufbewahrung, Zugriffsschutz und Löschkonzept mit Hochschule klären. Lokale Speicherung und Reset-Funktion prüfen. Testfälle: alle Bedingungen erfüllt; T3 nicht erforderlich; T3 erforderlich aber nicht erfüllt; unbeantwortete Fragen; Widerspruch zwischen Freitext und Auswahl; optionale Zusatzangaben; Diktat verweigert; KI-Dienst nicht verfügbar; PDF und Export. Bei Änderungen des Lehrkontexts vorherige KI-Auswertung als veraltet markieren. Keine echten Befragungsrohdaten sind für die technische Übergabe erforderlich.
