// 1.
// Schreibe eine asynchrone Funktion:
//
// async function loadUser(id: number): Promise<unknown>
//
// Sie soll mit fetch() einen GET-Request an
// folgenden Endpunkt senden:
//
// https://jsonplaceholder.typicode.com/users/{id}
//
// Die ID soll dynamisch eingesetzt werden.
export {};
// 2.
// Warte auf die HTTP-Antwort.
//
// Speichere das Response-Objekt in einer
// Variablen response.
// 3.
// Prüfe, ob die HTTP-Anfrage erfolgreich war.
//
// Falls response.ok false ist,
// soll ein Error geworfen werden.
//
// Die Fehlermeldung soll den HTTP-Statuscode
// enthalten.
// 4.
// Lies anschließend die JSON-Daten aus
// der Response aus.
//
// Verwende response.json() und await.
//
// Speichere die Daten zunächst als unknown.
//
// Gib die Daten anschließend mit return zurück.
// 5.
// Implementiere:
//
// async function main(): Promise<void>
//
// Rufe darin loadUser(1) auf.
//
// Warte auf das Ergebnis und gib die
// erhaltenen Daten in der Konsole aus.
// 6.
// Verwende try/catch in main(), um Fehler
// beim Laden der Daten zu behandeln.
//
// Gib im Fehlerfall eine passende Meldung aus.
// 7.
// Teste deine Funktion auch mit:
// - User-ID 2
// - User-ID 99999
//
// Beobachte insbesondere das Verhalten,
// wenn ein User nicht existiert.
// 8.
// Erkläre abschließend in Kommentaren:
//
// - Wann wird die HTTP-Anfrage gestartet?
// - Welches Promise wird von fetch() zurückgegeben?
// - Warum wird response.json() ebenfalls awaited?
// - Wann wird das Promise von loadUser() erfüllt?
// - Was passiert bei einem HTTP-Fehler?
// - Warum wartet main() auf loadUser()?
//# sourceMappingURL=exercises.js.map