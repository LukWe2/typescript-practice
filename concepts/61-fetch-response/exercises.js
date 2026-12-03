// 1.
// Implementiere eine asynchrone Funktion:
//
// async function loadPost(id: number): Promise<unknown>
//
// Die Funktion soll über die übergebene ID dynamisch
// einen Post von JSONPlaceholder laden.
export {};
// 2.
// Erstelle innerhalb der Funktion ein separates Objekt
// namens options vom Typ RequestInit.
//
// Lege darin folgende Eigenschaften fest:
//
// - HTTP-Methode: GET
// - Accept-Header: application/json
//
// Übergib dieses Objekt als zweites Argument an fetch().
// 3.
// Warte auf das Response-Objekt.
//
// Prüfe, ob ein erfolgreicher HTTP-Status vorliegt.
// Falls nicht, wirf einen Error, dessen Nachricht
// den konkreten HTTP-Statuscode enthält.
// 4.
// Gib folgende Properties des Response-Objekts
// in der Konsole aus:
//
// - status
// - statusText
// - ok
// - url
// - redirected
// 5.
// Lies den Content-Type-Header der Response aus.
//
// Speichere ihn in einer Variable.
//
// Prüfe anschließend durch Narrowing, ob dieser
// Header vorhanden ist.
//
// Falls vorhanden, gib ihn in Großbuchstaben aus.
// Falls nicht vorhanden, gib eine entsprechende Meldung aus.
// 6.
// Prüfe zusätzlich mit einer anderen Methode,
// ob der Header "Cache-Control" existiert.
//
// Gib das Boolean-Ergebnis aus.
// 7.
// Durchlaufe alle verfügbaren Headers des
// Response-Objekts mit forEach().
//
// Gib jeweils den Namen und den Wert
// des aktuellen Headers aus.
// 8.
// Gib die Property bodyUsed aus, bevor du
// den Body ausliest.
//
// Lies anschließend den JSON-Body aus und
// speichere die Daten als unknown.
//
// Gib bodyUsed erneut aus.
//
// Gib am Ende der Funktion die geparsten Daten zurück.
// 9.
// Implementiere eine weitere asynchrone Funktion:
//
// async function loadPostAsText(id: number): Promise<string>
//
// Diese Funktion soll ebenfalls einen GET-Request
// an denselben Endpunkt senden und den HTTP-Status prüfen.
//
// Dieses Mal soll der Body allerdings als String
// ausgelesen und zurückgegeben werden.
// 10.
// Implementiere eine asynchrone Funktion:
//
// async function loadPostBothFormats(id: number):
//     Promise<{ json: unknown; text: string }>
//
// Die Funktion soll NUR EINEN HTTP-Request ausführen.
//
// Trotzdem soll sie sowohl die geparsten JSON-Daten
// als auch den ursprünglichen Body als String zurückgeben.
//
// Verwende hierfür die in diesem Konzept
// kennengelernte clone()-Methode.
// 11.
// Implementiere eine asynchrone Funktion:
//
// async function testBodyConsumption(): Promise<void>
//
// Lade darin einen Post über fetch().
//
// Lies den Body zunächst mit response.json() aus.
//
// Versuche anschließend, denselben Body noch einmal
// mit response.text() auszulesen.
//
// Behandle den dabei auftretenden Fehler mit try/catch.
//
// Erkläre in einem Kommentar, warum TypeScript diesen
// Fehler nicht bereits zur Compile Time erkennt.
// 12.
// Implementiere eine asynchrone main()-Funktion.
//
// Rufe darin nacheinander folgende Funktionen auf:
//
// - loadPost(1)
// - loadPostAsText(2)
// - loadPostBothFormats(3)
// - testBodyConsumption()
//
// Warte jeweils auf die Ergebnisse und gib diese aus.
//
// Verwende try/catch zur Fehlerbehandlung.
// 13.
// Rufe main() auf und behandle gegebenenfalls
// unbehandelte Rejections des main()-Promises.
// 14.
// Teste anschließend loadPost() zusätzlich mit
// einer nicht existierenden Post-ID, z.B. 99999.
//
// Beobachte das Verhalten deiner HTTP-Fehlerbehandlung.
//# sourceMappingURL=exercises.js.map