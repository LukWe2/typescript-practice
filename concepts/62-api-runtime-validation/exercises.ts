// 1.
// Implementiere einen Type Guard:
//
// function isUser(value: unknown): value is User
//
// Überprüfe, ob der übergebene Wert ein Objekt und nicht
// null ist und alle erforderlichen Properties mit den
// erwarteten Datentypen besitzt.
//
// Durchlaufe anschließend das vorgegebene testData-Array
// und überprüfe jedes Element mit deinem Type Guard.
//
// Gib jeweils aus, ob es sich um einen gültigen oder
// ungültigen User handelt.
//
// Wenn ein User gültig ist, gib zusätzlich dessen
// name-Property in Großbuchstaben aus.
//
// Beobachte insbesondere das Objekt mit den zusätzlichen
// Properties age und semester.


// 2.
// Implementiere einen weiteren Type Guard:
//
// function isPost(value: unknown): value is Post
//
// Überprüfe alle erforderlichen Properties und deren
// tatsächliche Datentypen.


// 3.
// Implementiere eine asynchrone Funktion:
//
// async function loadUser(id: number): Promise<User>
//
// Lade einen User von JSONPlaceholder über den Endpunkt:
//
// https://jsonplaceholder.typicode.com/users/{id}
//
// Prüfe den HTTP-Statuscode, lies den JSON-Body aus,
// behandle die Daten zunächst als unknown und validiere
// diese anschließend mit deinem Type Guard.
//
// Wirf einen Error, falls der HTTP-Status nicht erfolgreich
// ist oder die erhaltenen Daten ungültig sind.
//
// Gib andernfalls die validierten Daten zurück.
//
// Verwende keine Type Assertion mit as User.


// 4.
// Implementiere eine Assertion Function:
//
// function assertPost(value: unknown): asserts value is Post
//
// Verwende intern deinen bereits implementierten
// Type Guard isPost().
//
// Wirf einen Error, falls die Daten ungültig sind.
//
// Implementiere anschließend eine asynchrone Funktion:
//
// async function loadPost(id: number): Promise<Post>
//
// Lade einen Post von JSONPlaceholder über den Endpunkt:
//
// https://jsonplaceholder.typicode.com/posts/{id}
//
// Verwende dieses Mal deine Assertion Function zur
// Runtime-Validierung statt eines direkten Type-Guard-Aufrufs
// innerhalb einer if-Bedingung.


// 5.
// Implementiere einen Type Guard:
//
// function isUserArray(value: unknown): value is User[]
//
// Überprüfe, ob value tatsächlich ein Array ist und
// jedes einzelne Element dem Typ User entspricht.
//
// Verwende hierfür deinen bestehenden Type Guard isUser().
//
// Teste den Type Guard zusätzlich mit:
// - einem Array ausschließlich gültiger User
// - einem Array mit mindestens einem ungültigen User
// - einem leeren Array
// - einem einzelnen User-Objekt statt eines Arrays


// 6.
// Implementiere eine asynchrone Funktion:
//
// async function loadUsers(): Promise<User[]>
//
// Lade alle User von:
//
// https://jsonplaceholder.typicode.com/users
//
// Führe eine HTTP-Statusprüfung, JSON-Parsing und
// Runtime-Validierung mit isUserArray() durch.
//
// Gib das validierte User-Array zurück.
//
// Verwende anschließend eine passende Array-Methode,
// um ein Array mit den Namen aller User zu erzeugen.


// 7.
// Implementiere einen generischen Funktionstyp:
//
// Validator<T>
//
// Dieser Typ soll eine Funktion beschreiben,
// die einen Wert vom Typ unknown entgegennimmt
// und als Type Guard für den Typ T dient.


// 8.
// Implementiere eine generische asynchrone API-Funktion:
//
// async function fetchData<T>(
//     url: string,
//     validator: Validator<T>
// ): Promise<T>
//
// Die Funktion soll:
//
// - Einen GET-Request an die übergebene URL senden.
// - Auf das Response-Objekt warten.
// - Den HTTP-Status überprüfen.
// - Den JSON-Body vollständig auslesen und parsen.
// - Die erhaltenen Daten zunächst als unknown behandeln.
// - Die übergebene Validierungsfunktion aufrufen.
// - Bei ungültigen Daten einen Error werfen.
// - Bei gültigen Daten diese zurückgeben.
//
// Verwende keine Type Assertion mit as T.
//
// Die Funktion soll für unterschiedliche Datentypen
// wiederverwendbar sein.


// 9.
// Verwende deine generische fetchData()-Funktion, um:
//
// - einen einzelnen User zu laden,
// - einen einzelnen Post zu laden,
// - ein Array aller User zu laden.
//
// Gib bei einem Aufruf den generischen Typparameter
// explizit an.
//
// Verwende bei den anderen Aufrufen Type Inference,
// sodass TypeScript den generischen Typparameter
// automatisch inferiert.
//
// Notiere jeweils in einem Kommentar, welchen Typ
// die Ergebnisvariablen besitzen.
//
// Gib anschließend ausgewählte Properties der
// validierten Daten aus.


// 10.
// Lade einen User und einen Post concurrent,
// sodass du mit einem einzigen await auf beide
// Ergebnisse warten kannst.
//
// Verwende hierfür deine generische fetchData()-Funktion
// und ein bereits gelerntes Promise-Konzept.
//
// Speichere die beiden Ergebnisse mittels Destructuring
// in zwei separaten Variablen.
//
// Gib anschließend den Namen des Users und
// den Titel des Posts aus.
//
// Notiere die Typen der beiden Ergebnisvariablen
// und den Typ des gemeinsamen Promises.


// 11.
// Teste deine generische API-Funktion absichtlich
// mit fehlerhaften Aufrufen:
//
// a) Verwende eine nicht existierende User-ID,
//    beispielsweise 99999, zusammen mit isUser.
//
// b) Lade einen existierenden User vom User-Endpunkt,
//    übergib aber den Type Guard isPost.
//
// Behandle beide Fehler jeweils mit einem eigenen
// try/catch-Block.
//
// Erkläre anschließend in Kommentaren:
//
// - An welcher Stelle wird jeweils der Fehler erkannt?
// - Welches Promise wird fulfilled bzw. rejected?
// - Warum verhindert TypeScript den falschen Validator
//   nicht bereits zur Compile Time?
// - Welchen Typ inferiert TypeScript beim zweiten Aufruf?
// - Warum wird das Promise von fetchData() rejected,
//   obwohl fetch() und möglicherweise auch .json()
//   erfolgreich waren?


// 12.
// Implementiere eine asynchrone main()-Funktion:
//
// async function main(): Promise<void>
//
// Teste darin deine verschiedenen API-Funktionen
// aus den vorherigen Aufgaben.
//
// Verwende eine sinnvolle Fehlerbehandlung.
//
// Gib die jeweiligen Ergebnisse direkt nach dem
// erfolgreichen Awaiten der entsprechenden Funktion aus.
//
// Stelle sicher, dass absichtlich erzeugte Fehler
// aus Aufgabe 11 separat aufgefangen werden und
// nicht die übrigen Tests verhindern.
//
// Rufe main() am Ende auf und behandle gegebenenfalls
// unbehandelte Rejections ihres Promises.