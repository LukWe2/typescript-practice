// 1.
// Schreibe eine async-Funktion main(): Promise<void>.
//
// Rufe darin mit map() für jeden User
// die Funktion saveUser() auf.
//
// Der Callback soll selbst async sein,
// saveUser() mit await aufrufen und
// den erhaltenen String zurückgeben.
export {};
// 2.
// Speichere das Ergebnis von map() in
// einer Variablen namens promises.
//
// Gib direkt danach aus:
//
// "map ist fertig"
//
// Überlege vor dem Ausführen, wann
// diese Meldung erscheinen wird.
// 3.
// Verwende Promise.all(), um alle
// Callback-Promises abzuwarten.
//
// Speichere die tatsächlichen Strings
// in einer Variablen results.
//
// Gib anschließend results aus.
// 4.
// Schreibe den map()-Callback anschließend
// so um, dass er selbst weder async
// noch await verwendet.
//
// Die Ergebnisse sollen gleich bleiben.
// 5.
// Implementiere dieselbe Verarbeitung
// anschließend mit for...of und await.
//
// Die User sollen bewusst nacheinander
// gespeichert werden.
// 6.
// Erkläre in eigenen Worten:
//
// - Welche Funktion wartet auf welche?
// - Wann werden die einzelnen Promises zurückgegeben?
// - Wann werden die Promises erfüllt?
// - Warum wartet map() nicht auf den Callback?
// - Was macht Promise.all()?
// - Warum ist for...of dagegen sequenziell?
//# sourceMappingURL=exercises.js.map