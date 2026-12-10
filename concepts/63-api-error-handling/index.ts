


























































// 1. Warum ist es bei einer REST-API-Anbindung sinnvoll,
// zwischen verschiedenen Fehlerarten zu unterscheiden,
// anstatt alle Fehler lediglich mit console.error() auszugeben?
//
// Welche vier grundlegenden Fehlerquellen haben wir
// bei unserer API-Anbindung kennengelernt?
//
// Welche unterschiedlichen Reaktionen könnte eine Anwendung
// bei diesen Fehlerarten ausführen?
//
// Antwort:
// Antwort:


// 2. Was ist die von JavaScript bereitgestellte Error-Klasse?
//
// Welche Bedeutung haben ihre Properties:
// - name
// - message
// - stack
// - cause
//
// Welche bereits vorhandenen Fehlerklassen erben von Error?
// Wird durch new Error() automatisch ein Fehler geworfen?
//
// Antwort:
// Antwort:


// 3. Erkläre folgende eigene Fehlerklasse vollständig.
/*
class HttpError extends Error {

    readonly status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "HttpError";
        this.status = status;
    }
}
*/
// Welche Aufgaben haben extends, constructor und super()?
//
// Warum müssen wir zunächst den Konstruktor der Elternklasse
// aufrufen, bevor wir innerhalb der Kinderklasse auf this
// zugreifen und Properties zuweisen können?
//
// Warum können wir auf name und message zugreifen,
// obwohl wir diese nicht selbst als Member unserer
// Kinderklasse definiert haben?
//
// Welche Properties stammen von der Elternklasse und
// welche definieren wir selbst?
//
// Warum ist es sinnvoll, status als separate Property
// zu speichern?
//
// Was bedeutet readonly auf der Type-Ebene und zur Runtime?
//
// Antwort:
// Antwort:


// 4. Wie funktioniert der instanceof-Operator?
/*
const error = new HttpError("Not Found", 404);

console.log(error instanceof HttpError);
console.log(error instanceof Error);
console.log(error instanceof ValidationError);
*/
// Welche Ergebnisse liefern die drei Ausgaben und warum?
//
// Welche Rolle spielt dabei die Vererbung?
//
// Was passiert bei instanceof auf der Type-Ebene
// und was wird zur Runtime tatsächlich überprüft?
//
// Welche Gemeinsamkeit besteht mit unseren Type Guards
// aus Konzept 62?
//
// Antwort:
// Antwort:


// 5. Warum besitzt die Variable error in einem catch-Block
// bei aktiviertem strict den Typ unknown?
/*
try {
    await fetchData(userUrl, isUser);
} catch (error) {
    console.error(error.message);
}
*/
// Warum führt selbst der Zugriff auf error.message
// zu einem TypeScript-Fehler?
//
// Warum können wir nicht direkt catch (error: HttpError)
// schreiben?
//
// Wie können wir auf die allgemeine Elternklasse Error
// narrowen und welche Properties stehen uns danach
// zur Verfügung?
//
// Warum müssen wir für den Zugriff auf error.status
// spezifischer auf HttpError narrowen?
//
// Antwort:
// Antwort:


// 6. Welche unterschiedlichen Funktionsebenen gibt es
// innerhalb unserer REST-API-Anbindung?
//
// Erkläre das Zusammenspiel zwischen:
//
// - main()
// - fetchData<T>() bzw. unserer früheren loadUser()-Funktion
// - fetch()
// - response.json()
//
// Welche Funktionen implementieren wir selbst und welche
// werden bereits von unserer Runtime bereitgestellt?
//
// Welche Funktion müssen wir verändern, wenn wir unsere
// eigene Fehlerkategorisierung implementieren möchten?
//
// Müssen wir die interne Implementierung von fetch()
// oder response.json() dafür verändern oder kennen?
//
// Antwort:
// Antwort:


// 7. Erkläre den Unterschied zwischen automatisch durch
// await und manuell durch throw geworfenen Fehlern anhand
// unserer vier Fehlerquellen.
/*
const response = await fetch(url);

if (!response.ok) {
    throw new HttpError("HTTP-Fehler", response.status);
}

const data: unknown = await response.json();

if (!validator(data)) {
    throw new ValidationError("Ungültige API-Daten");
}
*/
// Erkläre für jede der vier Fehlerquellen:
//
// - Auf welcher Funktionsebene entsteht das ursprüngliche
//   Problem bzw. wird das Problem erkannt?
//
// - Welches Promise wird fulfilled oder rejected?
//
// - Auf welcher Funktionsebene wird der Fehler durch
//   await oder manuell durch throw geworfen?
//
// - Haben wir selbst Einfluss darauf, welches ursprüngliche
//   Fehlerobjekt verwendet wird?
//
// Warum verursacht await nicht selbst die Rejection
// eines Promises, sondern reagiert lediglich darauf?
//
// Antwort:
// Antwort:


// 8. Was würde passieren, wenn eine untergeordnete Funktion
// einen intern auftretenden Fehler bereits selbst behandelt?
/*
async function lowerFunction(): Promise<string> {
    try {
        throw new Error("Fehler");
    } catch (error) {
        console.error(error);
        return "Alternativer Wert";
    }
}

async function upperFunction(): Promise<void> {
    const result = await lowerFunction();
    console.log(result);
}
*/
// Welchen Zustand besitzen die Promises der beiden
// Funktionen nach ihrer Ausführung?
//
// Wird durch await innerhalb von upperFunction()
// ein Fehler geworfen?
//
// Was würde sich ändern, wenn lowerFunction() den
// Fehler innerhalb ihres catch-Blocks erneut werfen würde?
//
// Wie lässt sich dieses Prinzip auf die interne
// Implementierung von fetch() übertragen?
//
// Warum müssen wir die interne Implementierung von fetch()
// trotzdem nicht kennen?
//
// Was versteht man unter einem API Contract und dem
// Black-Box-Prinzip bzw. Abstraktion?
//
// Warum beschreibt Promise<Response> allein noch nicht,
// unter welchen Bedingungen fetch() rejected wird?
//
// Antwort:
// Antwort:


// 9. Was passiert mit dem eigenen Promise einer
// übergeordneten async-Funktion, wenn das Promise einer
// untergeordneten Funktion rejected wird?
//
// Gehe davon aus, dass fetch() mit einem TypeError rejected
// wird und innerhalb von fetchData() awaited wird.
//
// Erkläre die vier möglichen Varianten:
//
// a) Der Fehler wird in fetchData() nicht aufgefangen.
//
// b) Der Fehler wird aufgefangen und fetchData()
//    anschließend normal beendet.
//
// c) Der Fehler wird aufgefangen und durch throw error
//    erneut geworfen.
//
// d) Der Fehler wird aufgefangen und durch
//    throw new NetworkError(...) wird ein neuer Fehler
//    geworfen.
//
// Welchen Zustand besitzen jeweils die Promises von
// fetch() und fetchData()?
//
// Welcher Wert bzw. Rejection-Grund wird jeweils
// an den Aufrufer weitergegeben?
//
// Warum bedeutet das Auffangen eines Fehlers nicht
// automatisch, dass das eigene Promise fulfilled wird?
//
// Warum verändert die Fehlerbehandlung niemals nachträglich
// den Zustand des bereits rejected Promises von fetch()?
//
// Was passiert, wenn fetch() lediglich aufgerufen,
// aber weder awaited noch dessen Promise anderweitig
// behandelt oder weitergegeben wird?
//
// Antwort:
// Antwort:


// 10. Was versteht man unter Error Wrapping?
/*
let response: Response;

try {
    response = await fetch(url);
} catch (error) {
    throw new NetworkError("Anfrage fehlgeschlagen", error);
}
*/
// Warum fangen wir die automatisch durch await geworfenen
// Fehler innerhalb von fetchData() lokal auf?
//
// Warum benötigen wir bei den manuell geworfenen HTTP-
// und Validierungsfehlern kein zusätzliches Error Wrapping?
//
// Wird das ursprüngliche Fehlerobjekt beim Error Wrapping
// verändert oder wird ein neues Fehlerobjekt erzeugt?
//
// Was ist der Unterschied zwischen throw error und
// throw new NetworkError(...)?
//
// Erkläre außerdem folgende Fehlerklasse:
/*
class NetworkError extends Error {

    constructor(message: string, cause?: unknown) {
        super(message, { cause });
        this.name = "NetworkError";
    }
}
*/
// Warum ist cause optional und besitzt den Typ unknown?
// Was bedeutet die Schreibweise { cause }?
// Wie wird der ursprüngliche Fehler gespeichert?
// Warum müssen wir auch cause zunächst narrowen,
// wenn wir auf cause.message zugreifen möchten?
// Welchen Vorteil hat cause für das Debugging?
//
// Antwort:
// Antwort:


// 11. Warum verwenden wir innerhalb von fetchData()
// separate, möglichst eng begrenzte try/catch-Blöcke?
//
// Warum wäre folgende Implementierung problematisch?
/*
try {
    const response = await fetch(url);

    if (!response.ok) {
        throw new HttpError("HTTP-Fehler", response.status);
    }

    const data: unknown = await response.json();

    if (!validator(data)) {
        throw new ValidationError("Ungültige Daten");
    }

    return data;

} catch (error) {
    throw new NetworkError("Netzwerkfehler", error);
}
*/
// Was passiert beispielsweise bei HTTP 404 oder einem
// Validierungsfehler?
//
// Warum deklarieren wir in unserer finalen Implementierung
// response und data außerhalb ihrer jeweiligen try-Blöcke?
//
// Welche Rolle spielt dabei der Block Scope von let und const?
//
// Warum weiß TypeScript durch Control Flow Analysis,
// dass response nach dem try/catch einen Wert besitzt,
// wenn der catch-Block immer einen Fehler wirft?
//
// Antwort:
// Antwort:


// 12. Erkläre die folgende vollständige generische
// API-Funktion Schritt für Schritt.
/*
type Validator<T> = (value: unknown) => value is T;

async function fetchData<T>(
    url: string,
    validator: Validator<T>
): Promise<T> {

    let response: Response;

    try {
        response = await fetch(url);
    } catch (error) {
        throw new NetworkError("Anfrage fehlgeschlagen", error);
    }

    if (!response.ok) {
        throw new HttpError(
            `HTTP-Fehler: ${response.status}`,
            response.status
        );
    }

    let data: unknown;

    try {
        data = await response.json();
    } catch (error) {
        throw new ParseError("Body-Verarbeitung fehlgeschlagen", error);
    }

    if (!validator(data)) {
        throw new ValidationError("Ungültige API-Daten");
    }

    return data;
}
*/
// Welche Fehler werden lokal aufgefangen und durch neue,
// spezifische Fehlerobjekte weitergegeben?
//
// Welche Fehler werden direkt manuell geworfen?
//
// Welche Zustände besitzen bei jeder der vier Fehlerquellen
// die Promises von fetch(), response.json() und fetchData()?
//
// Warum können bereits erfüllte Promises durch einen
// späteren Fehler nicht nachträglich rejected werden?
//
// Wie funktionieren weiterhin die Type Inference von T
// und das Narrowing von data auf T?
//
// Warum müssen wir die spezifischen Type Guards wie
// isUser() und isPost() weiterhin implementieren?
//
// Antwort:
// Antwort:


// 13. Wie funktioniert die vollständige Fehlerpropagation
// über unsere drei Funktionsebenen?
//
// Gehe davon aus, dass ein Netzwerkfehler auftritt und
// fetch() mit einem TypeError rejected wird.
/*
async function main(): Promise<void> {

    try {
        const user = await fetchData(userUrl, isUser);
        console.log(user.name);

    } catch (error) {

        if (error instanceof NetworkError) {
            console.error(error.message);

        } else if (error instanceof HttpError) {
            console.error(error.status);

        } else if (error instanceof ParseError) {
            console.error(error.message);

        } else if (error instanceof ValidationError) {
            console.error(error.message);

        } else if (error instanceof Error) {
            console.error(error.message);

        } else {
            console.error(error);
        }
    }
}

main().catch(console.error);
*/
// Erkläre den vollständigen Ablauf vom ursprünglichen
// Netzwerkproblem bis zur Fehlerbehandlung in main().
//
// Warum wird der Fehler auf zwei verschiedenen
// Funktionsebenen aufgefangen?
//
// Was sind die jeweiligen Aufgaben von fetchData()
// und main() bei der Fehlerbehandlung?
//
// Welche Zustände und Rejection-Gründe besitzen am Ende
// die Promises von fetch(), fetchData() und main()?
//
// Wann würde main().catch(console.error) ausgeführt werden?
//
// Warum müssen wir innerhalb der if/else-if-Struktur
// spezifische Kinderklassen vor der allgemeinen Elternklasse
// Error überprüfen?
//
// Wie können wir einen HttpError anhand von status
// noch genauer unterscheiden?
//
// Was bedeutet Separation of Concerns in diesem Kontext?
//
// Antwort:
// Antwort:


// 14. Warum besitzt unsere generische API-Funktion
// weiterhin den Rückgabetyp Promise<T>, obwohl sie
// unterschiedliche Fehler werfen kann?
//
// Was beschreibt der generische Typparameter eines Promises?
//
// Warum gibt es bei gewöhnlichen Promises keinen zweiten
// Typparameter für den Rejection-Grund, beispielsweise
// Promise<User, HttpError>?
//
// Erkläre außerdem den Unterschied zwischen:
/*
new HttpError("Not Found", 404);

return new HttpError("Not Found", 404);

throw new HttpError("Not Found", 404);
*/
// Welche Auswirkungen haben die drei Operationen
// innerhalb einer async-Funktion auf:
//
// - die weitere Programmausführung,
// - den Promise-Zustand,
// - den Rückgabetyp,
// - das Verhalten von await beim Aufrufer,
// - das Ausführen eines catch-Blocks?
//
// Antwort:
// Antwort:


// 15. Wie könnten wir unsere API-Fehler alternativ mit
// einem generischen Result-Typ modellieren?
/*
type Result<T, E> =
    | { success: true; data: T }
    | { success: false; error: E };

type ApiError =
    | NetworkError
    | HttpError
    | ParseError
    | ValidationError;
*/
// Was beschreibt folgender Rückgabetyp?
//
// Promise<Result<T, ApiError>>
//
// Wie unterscheiden sich die Rückgabewerte im Erfolgs-
// und Fehlerfall und welchen Zustand besitzt das Promise
// jeweils?
//
// Wie müssten wir automatisch entstehende Rejections
// von fetch() und response.json() behandeln, damit sie
// als reguläre Result-Objekte zurückgegeben werden?
//
// Wie funktioniert das Narrowing beim Aufrufer anhand
// der success-Property?
//
// Kann eine Result-basierte async-Funktion trotzdem
// rejected werden?
//
// Was sind die grundlegenden Unterschiede zwischen
// dem Exception-basierten und dem Result-basierten Ansatz
// hinsichtlich Rückgabetypen, Promise-Zuständen,
// Fehlerpropagation und Fehlerbehandlung?
//
// Antwort:
// Antwort: