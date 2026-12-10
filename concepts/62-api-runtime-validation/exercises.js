// 1.
// Implementiere folgenden spezifischen Type Guard:
//
// function isUser(value: unknown): value is User
//
// Überprüfe zur Runtime, ob:
//
// - value ein Objekt ist,
// - value nicht null ist,
// - alle benötigten Properties vorhanden sind,
// - alle benötigten Properties den richtigen Typ besitzen.
//
// Iteriere anschließend über testData und überprüfe
// jeden einzelnen Wert mit isUser().
//
// Gib bei gültigen User-Objekten den Namen in
// Großbuchstaben aus.
//
// Gib bei ungültigen Werten eine entsprechende Meldung aus.
export {};
// 2.
// Implementiere folgenden spezifischen Type Guard:
//
// function isPost(value: unknown): value is Post
//
// Überprüfe alle benötigten Properties und deren Typen.
//
// Erzeuge anschließend selbst drei Testobjekte:
//
// - einen gültigen Post,
// - einen Post mit einer fehlenden Property,
// - einen Post mit einem falschen Property-Typ.
//
// Teste alle drei Objekte mit isPost().
// 3.
// Implementiere folgende asynchrone Funktion:
//
// async function loadUser(id: number): Promise<User>
//
// Die Funktion soll:
//
// a) Einen User über folgenden Endpoint laden:
//
//    `${BASE_URL}/users/${id}`
//
// b) Den HTTP-Status überprüfen und bei einem
//    nicht erfolgreichen Status einen Fehler werfen.
//
// c) Den Response-Body als JSON einlesen und die
//    erhaltenen Daten zunächst als unknown behandeln.
//
// d) Die Daten mithilfe von isUser() validieren.
//
// e) Bei ungültigen Daten einen Fehler werfen.
//
// f) Die validierten User-Daten zurückgeben.
//
// Verwende keine Type Assertion mit as User.
// 4.
// Implementiere folgende Assertion Function:
//
// function assertPost(value: unknown): asserts value is Post
//
// Verwende innerhalb der Funktion den bereits
// implementierten Type Guard isPost().
//
// Wirf einen Fehler, wenn value kein gültiger Post ist.
//
// Implementiere anschließend:
//
// async function loadPost(id: number): Promise<Post>
//
// Lade einen Post über folgenden Endpoint:
//
// `${BASE_URL}/posts/${id}`
//
// Überprüfe den HTTP-Status, parse den Response-Body
// und behandle die erhaltenen Daten zunächst als unknown.
//
// Verwende für die Runtime-Validierung diesmal
// assertPost() anstelle eines eigenen if-Blocks
// mit isPost().
//
// Gib anschließend den validierten Post zurück.
// 5.
// Implementiere folgenden Type Guard:
//
// function isUserArray(value: unknown): value is User[]
//
// Überprüfe, ob es sich bei value um ein Array handelt
// und ob alle enthaltenen Elemente gültige User sind.
//
// Verwende hierfür deinen bereits implementierten
// Type Guard isUser().
//
// Teste die Funktion mit:
//
// - einem Array ausschließlich gültiger User,
// - einem Array mit mindestens einem ungültigen User,
// - einem leeren Array,
// - einem einzelnen gültigen User-Objekt.
//
// Gib die jeweiligen Ergebnisse aus.
// 6.
// Implementiere folgende asynchrone Funktion:
//
// async function loadUsers(): Promise<User[]>
//
// Lade alle User über folgenden Endpoint:
//
// `${BASE_URL}/users`
//
// Überprüfe den HTTP-Status und parse den Response-Body.
//
// Behandle die erhaltenen Daten zunächst als unknown.
//
// Validiere das gesamte Array mithilfe von isUserArray().
//
// Wirf bei ungültigen Daten einen Fehler.
//
// Gib anschließend das validierte User-Array zurück.
// 7.
// Definiere folgenden generischen Funktionstyp:
//
// Validator<T>
//
// Der Funktionstyp soll die Signatur eines Type Guards
// beschreiben, welcher:
//
// - einen Wert vom Typ unknown entgegennimmt,
// - mithilfe eines Type Predicates auf T narrowt.
//
// Überprüfe anschließend, ob du deine bereits
// implementierten Type Guards folgenden Variablen
// zuweisen kannst:
//
// const userValidator: Validator<User>
// const postValidator: Validator<Post>
// const userArrayValidator: Validator<User[]>
// 8.
// Implementiere folgende generische asynchrone Funktion:
//
// async function fetchData<T>(
//     url: string,
//     validator: Validator<T>
// ): Promise<T>
//
// Die Funktion soll:
//
// a) Einen GET-Request an die übergebene URL durchführen.
//
// b) Den HTTP-Status überprüfen und bei einem
//    nicht erfolgreichen Status einen Fehler werfen.
//
// c) Den Response-Body als JSON einlesen.
//
// d) Die erhaltenen Daten zunächst als unknown behandeln.
//
// e) Die übergebene Validierungsfunktion aufrufen.
//
// f) Bei ungültigen Daten einen Fehler werfen.
//
// g) Die validierten Daten zurückgeben.
//
// Verwende keine Type Assertion mit as T.
//
// Die Funktion soll unabhängig vom konkreten Datentyp
// wiederverwendbar sein.
// 9.
// Implementiere folgende asynchrone Testfunktion:
//
// async function testFetchData(): Promise<void>
//
// Lade mithilfe deiner generischen fetchData()-Funktion:
//
// - einen einzelnen User,
// - einen einzelnen Post,
// - ein Array aller User.
//
// Verwende die entsprechenden URLs und Type Guards.
//
// Gib bei einem Aufruf den generischen Typparameter
// explizit an und lasse ihn bei den übrigen Aufrufen
// automatisch inferieren.
//
// Gib anschließend aus:
//
// - den Namen des Users,
// - den Titel des Posts,
// - die Anzahl der User,
// - ein Array mit den Namen aller User.
//
// Fange mögliche Fehler mit try/catch auf.
// 10.
// Implementiere folgende asynchrone Funktion:
//
// async function testConcurrentRequests(): Promise<void>
//
// Lade mithilfe von fetchData() einen User und einen Post
// concurrent.
//
// Verwende Promise.all(), um beide Ergebnisse gemeinsam
// abzuwarten.
//
// Verwende Array Destructuring, um die beiden Ergebnisse
// in separaten Variablen zu speichern.
//
// Gib anschließend den Namen des Users und den Titel
// des Posts aus.
//
// Fange mögliche Fehler mit try/catch auf.
// 11.
// Implementiere folgende zwei asynchrone Funktionen:
//
// async function testHttpError(): Promise<void>
//
// async function testValidationError(): Promise<void>
//
// a) testHttpError():
//
//    Versuche, mithilfe von fetchData() einen nicht
//    existierenden User zu laden.
//
//    Verwende folgende URL:
//
//    `${BASE_URL}/users/99999`
//
//    Verwende isUser als Validator.
//
//    Fange den auftretenden Fehler auf und gib ihn aus.
//
//
// b) testValidationError():
//
//    Lade mithilfe von fetchData() einen existierenden
//    User über folgende URL:
//
//    `${BASE_URL}/users/1`
//
//    Übergib aber absichtlich isPost als Validator.
//
//    Fange den auftretenden Validierungsfehler auf
//    und gib ihn aus.
// 12.
// Implementiere folgende asynchrone Funktion:
//
// async function main(): Promise<void>
//
// Teste zunächst deine spezifischen API-Funktionen:
//
// - loadUser(1)
// - loadPost(1)
// - loadUsers()
//
// Gib jeweils geeignete Properties der erhaltenen
// Daten aus.
//
// Rufe anschließend folgende Testfunktionen
// sequenziell auf:
//
// - testFetchData()
// - testConcurrentRequests()
// - testHttpError()
// - testValidationError()
//
// Gib vor jedem Test eine passende Überschrift aus.
//
// Stelle sicher, dass absichtlich erzeugte Fehler
// bei einem Test nicht die nachfolgenden Tests verhindern.
//
// Rufe main() am Ende auf und behandle mögliche
// unbehandelte Rejections ihres eigenen Promises.
//# sourceMappingURL=exercises.js.map