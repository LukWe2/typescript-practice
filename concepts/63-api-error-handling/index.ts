const BASE_URL = "https://jsonplaceholder.typicode.com";

// Erfolgreiche Anfragen
const userUrl = `${BASE_URL}/users/1`;
const postUrl = `${BASE_URL}/posts/1`;
const usersUrl = `${BASE_URL}/users`;

// HTTP-Fehler
const invalidUserUrl = `${BASE_URL}/users/99999`;

// Netzwerkfehler
const networkErrorUrl = "http://127.0.0.1:1";

// Parsing-Fehler
const invalidJsonUrl = "data:text/plain,Hello World";


// 1.

class ValidationError extends Error {

    constructor(message: string){

        super(message);

        this.name = "ValidationError";
    }
}

const validationError01 = new ValidationError("Valdiation Error instance");

console.log(validationError01.name);
console.log(validationError01.message);
console.log(validationError01.stack);


// 2.

class HttpError extends Error {

    readonly status: number;


    constructor(message: string, status: number){

        super(message);

        this.name = "HttpError";

        this.status = status;
    }
}

const httpError01 = new HttpError("Http Error instance", 404);

console.log(httpError01 instanceof HttpError);
console.log(httpError01 instanceof Error);
console.log(httpError01 instanceof ValidationError);


console.log(httpError01.name);
console.log(httpError01.message);
console.log(httpError01.status);

// httpError01.status = 500;
// TypeScript-Fehler, da status readonly ist.


// 3.


class NetworkError extends Error {

    constructor(message: string, cause?: unknown){

        super(message, { cause });

        this.name = "NetworkError";
    }
}


class ParseError extends Error {

    constructor(message: string, cause?: unknown){

        super(message, { cause });

        this.name = "ParseError";
    }
}


// 4.

function testErrorWrapping(): void {

    try {

        throw new TypeError("TypeError");
    
    } catch(error){

        throw new NetworkError("NetworkError", error);
    }
}

// könnte hier in main-File so sein, dass Fehler propagiert werden und in main-File die Instanz des Errors dann geprüft wird
try {

    testErrorWrapping();

} catch(error){

    if (error instanceof NetworkError){

        console.log(`Error ist ein NetworkError, Name: ${error.name}, Message: ${error.message}`);

        if (error.cause instanceof TypeError){

            console.log(`Error ist ein TypeError: ${error.cause.message}`)
        }
    }
}



// 5.

async function lowerFunction1(): Promise<string> {

    try {

        throw new TypeError("TypeError was thrown in Exercise 5 (lowerFunction 1)!")
    
    } catch(error){

        return "Alternative String returned in lowerFunction1!";
    }
}

async function lowerFunction2(): Promise<string> {

    try {

        throw new TypeError("TypeError was thrown in Exercise 5! (lowerFunction 2)")
    
    } catch(error){

        throw error;
    }
}


async function upperFunction1(): Promise<void> {

    try {

        await lowerFunction1();

        console.log("upperFunction1 succesfully executed without error");
    
    } catch(error){

        console.error(error);
    }
}


async function upperFunction2(): Promise<void> {

    try {

        await lowerFunction2();
    
    } catch(error){

        console.log(error);
    }
}



// 6.

type Validator<T> = (value: unknown) => value is T;

async function fetchData<T>(url: string, validator: Validator<T>): Promise<T> {

    // response muss hier deklariert werden, sonst ist Variable nur im try/catch-Block bekannt und nicht mehr bei der HTTP-Status Prüfung
    let response: Response;

    // fangen wir lokal in dieser Funktion direkt auf und nicht erst in übergeordneter, weil Fehler in fetch() geworfen wird und wir diesen allgemeinen Error auffangen,
    // und einen spezifischeren, von uns selbst implementierten Error werfen
    try {

        response = await fetch(url);
    
    } catch(error){

        throw new NetworkError("NetworkError was thrown!", error);
    }

    if (!response.ok){

        throw new HttpError("HttpError was thrown!", response.status);
    }

    let data: unknown;

    try {
        data = await response.json();
    
    } catch(error){

        throw new ParseError("ParseError was thrown!", error);
    }

    if (!validator(data)){

        throw new ValidationError("ValidationError was thrown!");
    }

    return data;
}



// 7.

function handleApiError(error: unknown): void {

    if (error instanceof NetworkError) {
        console.error("Netzwerkfehler", error.cause);

    } else if (error instanceof HttpError) {
        console.error("HTTP-Fehler", error.status);

    } else if (error instanceof ParseError) {
        console.error("Parsing-Fehler", error.cause);

    } else if (error instanceof ValidationError) {
        console.error("Validierungsfehler", error.message);

    } else if (error instanceof Error) {
        console.error("Sonstiger Fehler", error.message);

    } else {
        console.error("Unbekannter Fehler", error);
    }
}

handleApiError(new Error("Unbekannter Fehler"));
handleApiError("Ein Fehler");
handleApiError(42);
handleApiError(null);



// 8.

function handleApiError2(error: unknown): void {

    if (error instanceof NetworkError) {
        console.error("Netzwerkfehler", error.cause);

    } else if (error instanceof HttpError) {

        console.error("HTTP-Status:", error.status);

        switch (error.status) {

            case 401:
                console.error("Anmeldung erforderlich");
                break;

            case 403:
                console.error("Keine Berechtigung");
                break;

            case 404:
                console.error("Ressource nicht gefunden");
                break;

            case 429:
                console.error("Zu viele Anfragen");
                break;

            case 500:
                console.error("Interner Serverfehler");
                break;

            default:
                console.error("Allgemeiner HTTP-Fehler");
        }

    } else if (error instanceof ParseError) {
        console.error("Parsing-Fehler", error.cause);

    } else if (error instanceof ValidationError) {
        console.error("Validierungsfehler", error.message);

    } else if (error instanceof Error) {
        console.error("Sonstiger Fehler", error.message);

    } else {
        console.error("Unbekannter Fehler", error);
    }
}

const httpError401= new HttpError(("HttpError of status 401 thrown!"), 401);
const httpError403 = new HttpError(("HttpError of status 403 thrown!"), 403);
const httpError404 = new HttpError(("HttpError of status 404 thrown!"), 404);
const httpError429 = new HttpError(("HttpError of status 429 thrown!"), 429);
const httpError500 = new HttpError(("HttpError of status 500 thrown!"), 500);

handleApiError(httpError401);
handleApiError(httpError403);
handleApiError(httpError404);
handleApiError(httpError429);
handleApiError(httpError500);
handleApiError(new HttpError("Bad Request", 400));



// 9.

type User = {
    id: number;
    name: string;
    email: string;
};


function isUser(value: unknown): value is User {

    return (

        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "name" in value &&
        typeof value.name === "string" &&
        "email" in value &&
        typeof value.email === "string"
    )
}


type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
};


function isPost(value: unknown): value is Post {

    return (

        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "userId" in value &&
        typeof value.userId === "number" &&
        "title" in value &&
        typeof value.title === "string" &&
        "body" in value &&
        typeof value.body === "string"
    )
}


function isUserArray(value: unknown): value is User[] {

    return (

        Array.isArray(value) && 
        value.every(isUser)
    )
}




async function testSuccessfulRequests(): Promise<void> {

    try {

        // Hier geben wir User explizit an. Bei den übrigen Aufrufen wird T anhand des übergebenen Type Guards inferiert
        const user01 = await fetchData<User>(userUrl, isUser);

        const post01 = await fetchData(postUrl, isPost);

        const userArray01 = await fetchData(usersUrl, isUserArray);


        console.log(user01.name);
        console.log(post01.title);
        console.log(userArray01.length);
    
    } catch(error){

        // handleApiError() bekommt hier einfach error durch catch Block und ordnet innerhalb dessen einem spezifischen Error zu, statt direkt hier also einfach
        // nochmal eine Funktion die sich darum kümmert anstatt den Code hier einzufügen
        handleApiError(error);
    }
}



// 10.

async function testNetworkError(): Promise<void> {

    try {

        await fetchData(networkErrorUrl, isUser);
    
    } catch(error){

        handleApiError(error);
    }
};

// machen wir hier nicht, weil in main genau das aufgerufen wird und nicht auf top-level:
// const testNetworkError01 = await testNetworkError();



// 11.

async function testHttpError(): Promise<void> {

    try {
        await fetchData(invalidUserUrl, isUser);
    
    } catch(error){

        handleApiError(error);
    }
}




// 12.

async function testParseError(): Promise<void> {

    try {
        await fetchData(invalidJsonUrl, isUser);

    } catch (error) {

        handleApiError(error);

        if (error instanceof ParseError) {

            if (error.cause instanceof SyntaxError) {

                console.log(error.cause.message);
            }
        }
    }
}


async function testValidationError(): Promise<void> {

    try {
        await fetchData(userUrl, isPost);
    
    } catch(error){

        // besitzen das ursprüngliche Fehlerobjekt bereits über die Catch-Variable error
        // können dasselbe Fehlerobjekt sowohl an handleApiError() übergeben als auch anschließend selbst überprüfen:

        handleApiError(error);

        if (error instanceof ParseError) {

            if (error.cause instanceof SyntaxError) {

                console.log(error.cause.message);
            }
        }
    }
}



// 13.

async function returnError(): Promise<HttpError> {

    return new HttpError("HttpErrow was thrown!", 404)
}

async function throwError(): Promise<User> {

    throw new HttpError("HttpErrow was thrown!", 404)
}


async function testReturnVsThrow(): Promise<void> {

    try {

        const httpError01 = await returnError();

        console.log(httpError01);

        
    } catch(error){

        console.log(error);
    }


    try{

        const httpError02 = await throwError();

        console.log(httpError02);
    
    } catch(error){

        console.log(error);
    }
}


// 14.


async function main(): Promise<void> {

    console.log("\n--- Aufgabe 5: Fehlerpropagation ---");
    await upperFunction1();
    await upperFunction2();

    console.log("\n--- Aufgabe 9: Erfolgreiche Anfragen ---");
    await testSuccessfulRequests();

    console.log("\n--- Aufgabe 10: Netzwerkfehler ---");
    await testNetworkError();

    console.log("\n--- Aufgabe 11: HTTP-Fehler ---");
    await testHttpError();

    console.log("\n--- Aufgabe 12a: Parsing-Fehler ---");
    await testParseError();

    console.log("\n--- Aufgabe 12b: Validierungsfehler ---");
    await testValidationError();

    console.log("\n--- Aufgabe 13: Return vs. Throw ---");
    await testReturnVsThrow();
}

main().catch(console.error);




















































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
// Antwort: Weil es verschiedene Arten von Fehlern gibt die passieren können während einer Abfrage von Daten von einer REST-API und man auf diese verschieden reagieren möchte.
// Die vier grundlegenden Fehlerquellen sind: Netzwerkfehler (bei fetch()), HTTP-Fehler (bei !response.ok), Parsing-Fehler (bei response.json()), Validierungsfehler (bei Prüfung mit Type Guard)

// Antwort: Richtig. Die vier Fehlerquellen hast du korrekt identifiziert.
// Es fehlen lediglich konkrete Beispiele für die unterschiedlichen Reaktionen einer Anwendung.
//
// Netzwerkfehler: Einen erneuten Versuch ermöglichen oder auf eine fehlende Internetverbindung hinweisen.
// HTTP-Fehler: Abhängig vom Statuscode unterschiedlich reagieren, beispielsweise bei 401 zur Anmeldung weiterleiten, bei 404 eine Meldung über die fehlende Ressource anzeigen oder bei 500 auf einen Serverfehler hinweisen.
// Parsing-Fehler: Eine fehlerhafte Serverantwort melden und den Fehler für das Debugging protokollieren.
// Validierungsfehler: Die ungültigen Daten ablehnen, damit die Anwendung nicht mit einer unerwarteten Datenstruktur weiterarbeitet.
//
// Das Ziel ist also, nicht nur zu erkennen, dass ein Fehler aufgetreten ist, sondern auch, welche Fehlerart vorliegt, um entsprechend darauf reagieren zu können.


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
// Antwort: Die von Error bereits bereitgestellte Error-Klasse ist eine Klasse für Fehler von denen man Objekte erstellen kann und dann diese Objekte werfen kann, die dann von catch-BGlöcken aufgefangen werden können
// name ist der Name des Fehlers, message die Beschreibung des Fehlers, stack der Stack Trace zur Fehlersuche und cause ein optionaler ursprünglicher Auslöser des Fehlers
// Die Kinderklassen TypeError, SyntaxError und RangeError werden schon von Elternklasse Error geerbt, wir können dann noch unsere eigenen custom Error Klassen schreiben die auch von Error erben.
// Durch new Error() wird nicht automatisch ein Fehler geworfen, das erstellt lediglich ein Objekt der Klasse Error. Es muss erst mit throw geworfen werden.

// Antwort: Richtig. Lediglich eine kleine sprachliche Korrektur bezüglich der Vererbung:
// TypeError, SyntaxError und RangeError erben von Error und nicht umgekehrt. JavaScript stellt uns diese spezialisierten Fehlerklassen bereits zur Verfügung.
//
// name: Name bzw. Bezeichnung des Fehlers.
// message: Beschreibung des Fehlers.
// stack: Stack Trace zur Fehlersuche, sofern von der Runtime bereitgestellt.
// cause: Optionale ursprüngliche Ursache des Fehlers, beispielsweise ein zuvor aufgefangenes Fehlerobjekt.
//
// Durch new Error() wird lediglich ein Objekt erzeugt. Erst durch throw wird dieses Objekt tatsächlich geworfen.
// Innerhalb einer async-Funktion führt ein nicht aufgefangener geworfener Fehler zur Rejection des eigenen Promises der Funktion.
// Ein Error-Objekt kann alternativ auch als regulärer Wert zurückgegeben oder ausgegeben werden, ohne dass ein Fehler geworfen wird.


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
// Antwort: Diese Fehlerklasse bedeutet, dass HttpError von der Klasse Error erbt. Sie hat somit die Properties und Funktionen der Elternklasse Error auch. Zusätzlich wird hier noch eine
// für die HttpError Klasse eigene Property status definiert, die auf Typebene nicht verändert werden darf.
//
// Wir müssen erst den Konstruktor der Elternklasse aufrufen, weil man sonst nicht auf this zugreifen kann also auf das jeweilige Objekt der direkten Klasse. Somit könnten wir im Konstruktor nicht die Propertys der HttpError Klasse mit den
// Eingaben über den Konstruktor zuweisen.
//
// Auf die Properties name und message können wir zugreifen, obwohl wir diese nicht selbst als Member der HttpError Klasse haben, weil wenn man von einer Klasse erbt wie HttpError hier von Error, dann bekommmt diese die Properties
// und Funktionen der Elternklasse mit und kann diese für deren eigene Objekte nutzen.
//
// Es ist sinnvoll, status als separate Property zu speichern weil wir später dann auf den HTTP-Fehlercode zugreifen können und somit auf verschiedene Codes verschiedene reagieren können bzw. unterscheiden können.

// Antwort: Richtig. Ergänzend sollten die Aufgaben der einzelnen Bestandteile noch ausdrücklich genannt werden.
//
// extends Error: Definiert HttpError als abgeleitete Klasse der Elternklasse Error.
// constructor: Wird beim Erzeugen einer neuen Instanz ausgeführt und nimmt hier die Fehlermeldung und den HTTP-Statuscode entgegen.
// super(message): Ruft den Konstruktor der Elternklasse Error auf, wodurch unter anderem die message-Property initialisiert wird.
//
// Bei einem eigenen Konstruktor einer abgeleiteten Klasse muss super() vor dem Zugriff auf this ausgeführt werden, da dadurch die Instanz initialisiert und this verfügbar gemacht wird.
// Erst anschließend können wir die Properties der Instanz über this setzen.
// Diese Regel gilt allgemein für abgeleitete Klassen in JavaScript und TypeScript.
//
// Die Properties name, message, stack und cause stehen aufgrund der Elternklasse Error zur Verfügung.
// Wir müssen sie deshalb nicht erneut als Member der Kinderklasse deklarieren.
// Mit this.name = "HttpError" verändern wir eine bereits durch die Elternklasse verfügbare Property.
// status ist dagegen eine zusätzliche, selbst deklarierte Property von HttpError.
//
// Der Vorteil einer separaten status-Property besteht darin, dass wir später programmatisch auf den Statuscode zugreifen können, ohne ihn erst aus der Fehlermeldung extrahieren zu müssen.
//
// readonly verhindert auf der Type-Ebene eine nachträgliche Zuweisung außerhalb der erlaubten Initialisierung, beispielsweise error.status = 500.
// Zur Runtime existiert readonly nicht mehr. Die Property wird dadurch nicht automatisch unveränderlich gemacht.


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
// Antwort: Der instanceof Operator überprüft ob ein Wert eine Instanz einer bestimmten Klasse ist. Er überprüft zur Runtime und Typebene verschiedene Dinge. 
// Zur Runtime: überprüft tatsächlich, ob es sich um eine Instanz des spezifizierten Error handelt. Nur bei erfolgreicher Prüfung wird der entsprechende Block ausgeführt.
// Zur Typzeit: TypeScript erkennt instanceof als Narrowing-Mechanismus. Innerhalb eines if-Blocks könnte die error-Variable dann als spezifischer Error behandelt werden.
//
// Ergebnisse: console.log(error instanceof HttpError); -> true, console.log(error instanceof Error); -> true, console.log(error instanceof ValidationError); -> false
// Aufgrund der Vererbung ist das error Objekt sowohl eine Instanz von HttpError als auch eine Instanz von Error.
//
// Das Zusammenspiel aus Compile-Time-Narrowing und Runtime-Prüfung und dass diese unterschiedliche Sachen prüfen ist das was ein Type Guard auch macht.

// Antwort: Richtig. Alle drei Ergebnisse sind korrekt.
//
// Technisch überprüft instanceof bei gewöhnlichen Klassen zur Runtime, ob sich der Prototyp der angegebenen Klasse in der Prototypenkette des überprüften Objekts befindet.
//
// Da HttpError von Error erbt, befinden sich sowohl HttpError.prototype als auch Error.prototype in der Prototypenkette unserer Instanz.
// ValidationError.prototype befindet sich dagegen nicht in dieser Kette.
//
// instanceof gibt zur Runtime einen Boolean zurück.
// Innerhalb einer if-Bedingung ermöglicht dieser Operator TypeScript gleichzeitig das Narrowing.
//
// Beispielsweise darf TypeScript innerhalb von if (error instanceof HttpError) den Wert als HttpError behandeln und den Zugriff auf status erlauben.
//
// Wie bei unseren Type Guards aus Konzept 62 findet die tatsächliche Prüfung zur Runtime statt, während TypeScript bereits zur Compile Time analysiert, welche Typinformationen in den jeweiligen Kontrollflusspfaden gelten.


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
// Antwort: Der Grund dafür ist, dass JavaScript nicht ausschließlich Error-Objekte werfen kann, sondern auch einfach ein String oder eine Zahl als number oder null oder ein Objekt.
// TypeScript kann also nicht davon ausgehen, dass der aufgefangene Wert überhaupt eine message-Property besitzt. Deshalb braucht auch error.message Narrowing.
//
// Narrowing auf Elternklasse Error: if (error instanceof Error) { ... }, es stehen dann die Properties zur Verfügung die die Error Klasse alle hat.
// 
// Für den Zugriff auf error.status müssen wir auf HttpError narrowen weil nur diese Klasse (unsere eigene Implementation) diese Property besitzt, alle anderen Klassen sowohl Elternklasse Error als auch die erbenden Kinderklassen nicht

// Antwort: Richtig. Es fehlt lediglich die Erklärung, warum wir catch (error: HttpError) nicht schreiben dürfen.
//
// Bei aktiviertem strict ist standardmäßig auch useUnknownInCatchVariables aktiviert. Deshalb besitzt die Catch-Variable zunächst den Typ unknown.
// Ein catch-Block kann alle geworfenen JavaScript-Werte auffangen und filtert nicht automatisch nach einer bestimmten Fehlerklasse.
// Deshalb sind bei einer expliziten Typannotation der Catch-Variable ausschließlich unknown und any erlaubt.
//
// Durch if (error instanceof Error) narrowen wir auf die allgemeine Elternklasse und können anschließend auf name, message, stack und cause zugreifen.
// Diese Prüfung ist auch erfolgreich, wenn das tatsächliche Objekt eine Instanz einer unserer Kinderklassen ist.
//
// Für den typsicheren Zugriff auf status können wir spezifischer durch if (error instanceof HttpError) narrowen.
// Danach stehen uns sowohl die geerbten Properties von Error als auch die zusätzliche Property status zur Verfügung.
//
// Das gesamte error-Objekt dürfen wir übrigens auch ohne Narrowing mit console.error(error) ausgeben, da wir dabei nicht auf eine bestimmte Property zugreifen.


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
// Antwort: fetch() und response.json() werden bereits von der Runtime bereitgestellt also von TypeScript selbst. main() und fetchData<T>() implementieren wir selbst.
//
// Wenn wir unsere eigene Fehlerkategorisierung implementieren möchten, müssen wir die Implementation von fetchData<T>() ändern, da wir hier die automatisch geworfenen Fehler von fetch() und json() auffangen müssen und 
// unsere eigenen Fehler rethrowen müssen dafür, die von uns implementierten Funktionen bzw. deren Errors also HTTP-Error und Validierungserror mit Type Guard werfen wir sowieso selbst und können direkt unsere eigenen Fehler werfen,
// ohne erstmal einen Fehler aus der einen Ebene tiefer auffangen und dann dann den spezifischen Fehler zu werfen.

// Antwort: Größtenteils richtig. Eine wichtige Korrektur ist, dass fetch() und response.json() nicht von TypeScript selbst bereitgestellt werden.
// Sie gehören zur Fetch API und werden beispielsweise von einem Browser oder unserer Node.js-Runtime bereitgestellt.
// TypeScript stellt lediglich die entsprechenden Typdefinitionen zur Verfügung.
//
// Unsere drei Funktionsebenen:
//
// Ebene 1: main()
// Unsere selbst implementierte aufrufende Funktion. Sie awaited fetchData(), verarbeitet die erfolgreichen Daten oder behandelt die kategorisierten Fehler.
//
// Ebene 2: fetchData<T>()
// Unsere selbst implementierte generische API-Funktion, die unsere frühere spezifische loadUser()-Funktion ersetzt. Sie ruft fetch() und response.json() auf, überprüft den HTTP-Status und validiert die erhaltenen Daten.
//
// Ebene 3: fetch() und response.json()
// Bereits bereitgestellte Funktionen, welche die HTTP-Anfrage bzw. die Verarbeitung des Response-Bodys übernehmen.
//
// Für unsere Fehlerkategorisierung verändern wir ausschließlich unsere eigene Funktion fetchData().
// Wir fangen dort die durch await geworfenen Fehler auf und werfen eigene spezifische Fehlerobjekte.
// Die HTTP- und Validierungsfehler können wir direkt selbst als spezifische Fehler werfen.
//
// Die interne Implementierung der bereitgestellten Funktionen müssen wir dafür weder verändern noch kennen. Wir müssen lediglich ihr nach außen definiertes Verhalten kennen.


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
// Antwort: Bei den automatisch geworfenen Fehlern weil sie in der Funktion selbst passieren also fetch() und json() entsteht das Problem in der internen Implementierung, darin wird auch der Fehler geworfen. Deshalb müssen wir diese Fehler
// innerhalb von fetchData<T>() mit try/catch auffangen und unser selbst implementierten spezifischeren Fehler werfen. Bei den Fehlern die in der Ebene der fetchData<T>() Funktion passieren können wir direkt unsere spezifischen Fehler
// werfen, weil response.ok ein Boolean ist und auch validator(data) ein Boolean returned und keine Funktion ist die innerhalb derer selbst einen Fehler noch werfen kann wie fetch() und join().
//
// fetch() und join() geben selbst ein Promise zurück was bei Fehler rejected werden, dadurch dass wir innerhalb von fetchData<T>() auf diese FUnktionen awaiten wird dadurch auch das Promise von fetchData<T>() rejected und nach main()
// propagiert wo wir dann die Fehler (automatische und manuelle) auffangen und endgültig behandeln (nach weiterwerfen von automatischen und initialem Werfen der manuellen). Bei den manuellen werden die Fehler erstmals direkt in fetchData<T>()
// geworfen und dadurch wird auch hier das Promise von fetchData<T>() rejected, nur ohne vorheriges Weiterwerfen weil in einer Funktion eine Ebene tiefer schon ein Promise rejected wurde.
//
// Wir haben keinen Einfluss darauf, welches ursprüngliche Fehlerobjekt in fetch() oder json() verwendet wird, weshalb wir auch diesen Fehler auffangen und dann nochmal werfen, diesmal aber als spezfischen Fehler.

// Antwort: Dein grundlegendes Verständnis der Funktionsebenen und der Fehlerkategorisierung ist richtig. Einige wichtige Präzisierungen sind aber notwendig.
//
// Erstens: Wir wissen nicht, ob innerhalb der Implementierung von fetch() oder response.json() tatsächlich ein throw ausgeführt wird. Wir wissen lediglich, dass deren Promise unter bestimmten Bedingungen rejected wird.
//
// Zweitens: Durch await wird zunächst der Rejection-Grund innerhalb von fetchData() geworfen. Das eigene Promise von fetchData() wird nicht allein durch das awaiten eines rejected Promises rejected.
// Es wird erst rejected, wenn der geworfene Fehler nicht lokal aufgefangen wird oder wir ihn auffangen und anschließend einen Fehler werfen, der die Funktion unbehandelt verlässt.
//
// Drittens: validator(data) ist durchaus ein Funktionsaufruf. Auch eine Funktion mit dem Rückgabetyp boolean kann grundsätzlich einen Fehler werfen.
// Unser Type Guard ist jedoch so implementiert, dass er bei ungültigen Daten regulär false zurückgibt. Diesen Rückgabewert überprüfen wir und werfen anschließend selbst einen Fehler.
//
// Viertens: Du meinst response.json() und nicht join().
//
// Die vier Fehlerquellen im Einzelnen:
//
// 1. Netzwerkfehler:
// Das ursprüngliche Problem entsteht auf der Ebene von fetch().
// Das Promise von fetch() wird rejected, beispielsweise mit einem TypeError.
// Durch await wird dieser Fehler innerhalb von fetchData() geworfen.
// Wir fangen ihn lokal auf und werfen einen neuen NetworkError.
// Das eigene Promise von fetchData() wird mit NetworkError rejected.
// response.json() wird nicht mehr aufgerufen.
//
// 2. HTTP-Fehler:
// Das Promise von fetch() wird fulfilled, da eine reguläre HTTP-Response erhalten wurde.
// Innerhalb von fetchData() erkennen wir durch !response.ok, dass der HTTP-Status nicht erfolgreich ist.
// Wir werfen direkt selbst einen HttpError.
// Das eigene Promise von fetchData() wird rejected.
// response.json() wird nicht mehr aufgerufen.
//
// 3. Parsing-Fehler:
// Das Promise von fetch() wird fulfilled.
// Das Promise von response.json() wird beispielsweise aufgrund ungültiger JSON-Syntax rejected.
// Durch await wird der Rejection-Grund innerhalb von fetchData() geworfen.
// Wir fangen ihn auf und werfen einen neuen ParseError.
// Das eigene Promise von fetchData() wird mit ParseError rejected.
//
// 4. Validierungsfehler:
// Die Promises von fetch() und response.json() werden beide fulfilled.
// Unser Validator gibt false zurück.
// Innerhalb von fetchData() werfen wir direkt einen ValidationError.
// Das eigene Promise von fetchData() wird rejected.
//
// Bei den automatisch geworfenen Fehlern können wir nicht direkt bestimmen, welches ursprüngliche Fehlerobjekt die bereitgestellte Funktion als Rejection-Grund verwendet.
// Bei den manuell geworfenen Fehlern bestimmen wir das Fehlerobjekt selbst.
//
// await selbst verursacht keine Rejection. Es wartet auf das Ergebnis eines Promises und liefert bei Fulfillment den enthaltenen Wert oder wirft bei Rejection den Rejection-Grund.
// Dasselbe Promise würde auch ohne await rejected werden.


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
// Antwort: Wenn eine untergeordnete Funktion einen intern auftretenden Fehler bereits selbst behandelt, dann wird das Promise der untergeordneten Funktion nicht rejected sondern mit dem im catch-Block definierten und returnten
// Wert fulfilled. Dadurch wird auch in der übergeordneten Funktion beim await auf diese untergeordnete Funktion kein Fehler geworfen. Innerhalb von upperFunction() wird somit bei await lowerFunctinon() kein Fehler geworfen.
//
// Wenn lowerFunction() den Fehler innerhalb ihres catch-Blocks erneut werfen würde, dann wäre die Situation wie wenn lowerFunction() den Fehler nicht behandeln würde, das Promise von lowerFunction() wird wieder rejected 
// und das Promise von upperFunction() potentiell auch, nur wenn innerhalb derer auf lowerFunction() awaited wird.
//
// Wir müssen nicht wissen, wie fetch() intern implementiert ist, sondern welches Verhalten die Funktion nach außen garantiert. Das bezeichnet man als API Contract beziehungsweise den Vertrag einer Schnittstelle
// Bei einer bereitgestellten Funktion interessieren uns insbesondere ihre Parameter, ihr Rückgabetyp, ihre Funktionalität und die Bedingungen, unter denen Fehler auftreten.
// Ob fetch() intern Fehler auffängt, erneut versucht oder weitere Funktionen verwendet, ist für unsere Implementierung zunächst irrelevant. Wir müssen lediglich wissen, unter welchen Bedingungen das Promise, das wir von fetch() erhalten, erfüllt oder rejected wird.
// Dieses Prinzip bezeichnet man auch als Black-Box-Prinzip beziehungsweise Abstraktion.

// Promise<Response> beschreibt allein noch nicht, unter welchen Bedingungen fetch() rejected wird, weil das nur bedeutet dass die Funktion so ein Promise returned und nicht wann es rejected wird.

// Antwort: Größtenteils richtig. Beim Zusammenhang zwischen den Promise-Zuständen fehlt noch eine kleine, aber wichtige Bedingung.
//
// In der gegebenen Implementierung wird das Promise von lowerFunction() mit "Alternativer Wert" fulfilled, da die Funktion den Fehler intern auffängt und einen regulären Wert zurückgibt.
// Durch await erhält upperFunction() diesen String und kann normal fortgesetzt werden.
// Das Promise von upperFunction() wird anschließend mit undefined fulfilled.
//
// Würde lowerFunction() den Fehler erneut werfen, würde ihr eigenes Promise rejected.
// Durch await würde anschließend innerhalb von upperFunction() ein Fehler geworfen.
// Das Promise von upperFunction() würde aber nur dann ebenfalls rejected werden, wenn dieser Fehler innerhalb von upperFunction() nicht aufgefangen wird oder erneut unbehandelt geworfen wird.
// In der hier gegebenen Implementierung besitzt upperFunction() keinen try/catch-Block. Deshalb würden in dieser Variante beide Promises rejected.
//
// Genau dasselbe Prinzip gilt theoretisch für die interne Implementierung von fetch(). Würde fetch() ein internes Problem vollständig behandeln und anschließend eine Response liefern, würde beim Awaiten kein Fehler geworfen.
//
// Wir müssen diese interne Implementierung nicht kennen, da wir uns am dokumentierten API Contract orientieren können.
// Dieser beschreibt das nach außen definierte Verhalten der Funktion, einschließlich der Bedingungen für Fulfillment und Rejection.
//
// Promise<Response> beschreibt ausschließlich den Typ des erfolgreichen Promise-Wertes. Welche Fehler auftreten können, ergibt sich daraus nicht.
// Dafür benötigen wir die Dokumentation bzw. Spezifikation der API.
//
// Deine Erklärung des API Contracts und des Black-Box-Prinzips ist richtig.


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
// Antwort: Mit dem eigenen Promise einer übergeordneten asynchronen Funktion passiert, wenn das Promise einer untergeordneten Funktion rejected wird, dass das Promise der übergeordneten asynchronen Funktion ebenfalls rejected wird. Dies gilt aber nur, wenn in der untergeordneten Funktion der Fehler nicht behandelt wird oder weitergeworfen wird nochmal.

// Die erste mögliche Variante, also dass der Fehler den fetchData() dann nicht aufgefangen wird, dann wird auch das Promise der übergeordneten Funktion fetchData() rejected und wird an die übergeordnete Funktion in diesem Fall main weitergegeben. Und wenn in main wiederum auf die Funktion gewartet wird mit await, dann wird auch das Promise von main rejected.

// Für den Fall B, dass der Fehler aufgefangen wird und fetchData anschließend normal beendet wird, dann ist das Promise von fetchData nicht rejected, sondern mit dem im catch-Block aufgefangenen Fehler und zurückgegebenen Wert erfüllt.

// Für den Fall C Dass der Fehler aufgefangen wird und durch throw Error nochmal geworfen wird. Hier ist es so, dass das Promise von Fetch Data ebenfalls rejected wird, genauso wie die untergeordnete Funktion beziehungsweise deren Promise und somit das rejected Promise an die übergeordnete Funktion wiederum von der übergeordneten Funktion gegeben wird, in diesem Fall main wahrscheinlich. Und dass dann, wenn innerhalb von main awaited wird auf diese übergeordnete Funktion, der wir jetzt gerade ausgehen, dann auch das Promise dieser main-Funktion rejected wird.

// Für den Fall D, dass der Fehler aufgefangen wird und durch einen anderen Fehler wiederum geworfen wird, also ein neuer Fehler, wie bei uns diese spezifischeren Fehler, dann ist es so, dass auch das Promise vom Fetch Data wieder rejected wird und eben von main auch, wenn in main auf die fetchData-Methode gewartet wird.

// Das Auffangen eines Fehlers bedeutet nicht automatisch, dass das eigene Promise fulfilled wird, weil man wie gesagt auch den Fehler nochmal werfen kann, auch wenn man den ursprünglichen Fehler einmal auffängt. Und ich glaube, es kann auch noch andere Sachen einfach passieren im Code, die wiederum ein weiterer Fehler werfen. Und dann kann das Promise, das eigene Promise der Funktion auch wieder rejected werden.

// Die Fehlerbehandlung verändert nachträglich niemals den Zustand des bereits rejected Promise von fetch, weil es sozusagen abgeschlossen ist. Das heißt, wenn das Promise einmal rejected wird, dann ist es rejected und dieser Zustand kann auch nicht in der übergeordneten Funktion irgendwie verändert werden. Das kann nur vorher in der untergeordneten Funktion, also in dem Fall in der fetch-Funktion selbst passieren.

// Ein Fetch lediglich aufgerufen wird in fetchData, aber weder awaited noch dessen Promise anderweitig behandelt oder weitergegeben wird. Dann würden wir in fetch reingehen, dann würde fetch ausgeführt werden. Aber fetchData würde dann einfach weiterlaufen. Also wenn innerhalb von fetchData, von fetch dann entweder awaited wird oder die Funktion fertig ist, dann wird eben das Promise von fetch an fetchData wieder zurückgegeben. Und würde als Daten dann sozusagen ein Promise einfach zurückgeben oder die fetchData-Funktion würde, wenn innerhalb von fetch awaited wird, weiterlaufen schon.

// Antwort: Die vier Möglichkeiten der Fehlerbehandlung hast du grundsätzlich verstanden. Allerdings gibt es noch eine wichtige Verwechslung bezüglich der Rejection der jeweils übergeordneten Funktion.
//
// Wenn das Promise einer untergeordneten Funktion bereits rejected wurde, hängt der Zustand des Promises der übergeordneten Funktion nicht mehr davon ab, wie die untergeordnete Funktion ihren Fehler behandelt hat.
// Entscheidend ist jetzt, wie die ÜBERGEORDNETE Funktion mit dem durch await geworfenen Fehler umgeht.
//
// a) Fehler wird innerhalb von fetchData() nicht aufgefangen:
// Promise von fetch(): rejected mit TypeError.
// Durch await wird der TypeError innerhalb von fetchData() geworfen.
// Da dieser Fehler nicht aufgefangen wird, wird auch das Promise von fetchData() mit demselben TypeError rejected.
//
// b) Fehler wird aufgefangen und fetchData() normal beendet:
// Promise von fetch(): rejected mit TypeError.
// Durch await wird der TypeError innerhalb von fetchData() geworfen und dort aufgefangen.
// Wenn fetchData() anschließend einen regulären Wert zurückgibt, wird ihr eigenes Promise mit diesem Wert fulfilled.
// Bei einer Funktion mit Promise<void> wäre der erfolgreiche Wert bei normaler Beendigung ohne explizites return undefined.
// Der aufgefangene Fehler selbst ist nicht automatisch der erfolgreiche Rückgabewert.
//
// c) Fehler wird aufgefangen und durch throw error erneut geworfen:
// Promise von fetch(): rejected mit TypeError.
// Der ursprüngliche TypeError wird innerhalb von fetchData() aufgefangen und erneut geworfen.
// Das Promise von fetchData() wird mit demselben TypeError rejected.
//
// d) Fehler wird aufgefangen und ein neuer Fehler wird geworfen:
// Promise von fetch(): rejected mit TypeError.
// Der TypeError wird innerhalb von fetchData() aufgefangen.
// Wir erzeugen und werfen einen neuen NetworkError.
// Das Promise von fetchData() wird mit NetworkError rejected.
//
// WICHTIG bezüglich main():
// Bei den Varianten a), c) und d) wird das Promise von fetchData() rejected.
// Durch await fetchData(...) wird daraufhin innerhalb von main() der entsprechende Rejection-Grund geworfen.
// Das bedeutet aber noch NICHT automatisch, dass auch das Promise von main() rejected wird.
//
// Wenn main() diesen Fehler auffängt und anschließend normal beendet wird, wird das eigene Promise von main() fulfilled.
// Wenn main() den Fehler nicht auffängt oder ihn auffängt und erneut unbehandelt wirft, wird das eigene Promise von main() rejected.
//
// Diese Regel müssen wir auf jeder Funktionsebene separat anwenden.
//
// Deine Aussage, dass nach einem catch auch später noch ein weiterer Fehler auftreten kann, ist richtig. Solange die Funktion noch nicht erfolgreich beendet wurde, kann ein weiterer unbehandelter Fehler zur Rejection ihres eigenen Promises führen.
//
// Das Promise von fetch() bleibt in allen vier Varianten rejected, weil der Zustand eines bereits settled Promises nicht mehr verändert werden kann.
//
// Zum letzten Teil:
// Wenn wir innerhalb von fetchData() lediglich const promise = fetch(url); schreiben, erhalten wir das Promise von fetch() als regulären JavaScript-Wert.
// Wir müssen nicht wissen, ob fetch() intern mit async/await implementiert ist. Die Funktion kann ein noch pending Promise zurückgeben, ohne selbst irgendwo await zu verwenden.
//
// Da wir dieses Promise nicht awaiten, wird seine spätere Rejection nicht automatisch als Fehler innerhalb von fetchData() geworfen.
// fetchData() kann normal weiterlaufen und ihr eigenes Promise erfolgreich erfüllen, obwohl das Promise von fetch() später rejected wird.
// Wird dieses rejected Promise überhaupt nicht behandelt, kann eine Unhandled Promise Rejection entstehen.
//
// Würden wir stattdessen return fetch(url); schreiben, würde das eigene Promise der async-Funktion den Ausgang des zurückgegebenen Promises übernehmen. Das wäre allerdings bereits eine Weitergabe des Promises und damit ein anderer Fall als in der Frage.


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
// Antwort: Also oder error wrapping versteht man dass ein Fehler aus einer untergeordneten Funktion aufgefangen wird, lokal also in der Funktion, in der wir uns gerade befinden. Und also durch ein try-catch aufgefangen wird und dann ein spezifischerer eigener Fehler oder beziehungsweise einfach ein weiterer Fehler geworfen wird, in unserem Fall aber unseren spezifischeren eigens implementierten Fehler, dass wir da nochmal so einen werfen.

// Wie fangt die automatisch durch await geworfenen Fehler innerhalb von fetchData lokal auf, weil diese eben aus der fetch- und json-Funktion kommen Und wir nicht Einfluss auf die Art des Fehlers haben, das heißt das kann einfach ein allgemeiner Fehler sein oder irgendeine andere Art. Und wir wollen eben unseren spezifischen Netzwerkfehler werfen. Und deswegen fangen wir ihn auf, weil dieser Fehler eine Ebene von weiter unten kommt und werfen dann unseren eigenen Fehler lokal auf der Ebene, auf der wir gerade eben sind.

// Für die manuell geworfene HTTP und für den Validierungsfehler brauchen wir kein zusätzliches Error Wrapping, weil wir dafür keine Funktion benutzen. Also die ok Property ist ein Boolean und keine Funktion und kann da deswegen keinen Fehler werfen. Und auch unser type guard returns ein Boolean und ist keine Funktion, die in der innerhalb jetzt ein Fehler passieren kann beziehungsweise ist nicht vorgesehen. Und deswegen können wir hier direkt unseren spezifischen Fehler werfen und müssen kein Fehler vorher auffangen.

// Das ursprüngliche Fehler Objekt wird beim Error Wrapping nicht verändert, sondern es wird ein neues Fehlerobjekt erzeugt.

// Der Unterschied zwischen throw error und throw new NetworkError(...) ist, dass error ein Objekt der Elternklasse Error ist und throw new NetworkError(...) ein Objekt unseres spezifischen selbst implementierten Error-Klasse wirft.

// Antwort: Das grundlegende Prinzip des Error Wrappings hast du richtig verstanden. Es gibt allerdings zwei begriffliche Korrekturen und die Teilfragen zu cause fehlen noch.
//
// Error Wrapping bedeutet, dass wir einen ursprünglichen Fehler auffangen und anschließend ein neues Fehlerobjekt erzeugen, um den Fehler beispielsweise zu kategorisieren oder mit zusätzlichen Informationen anzureichern.
// Der ursprüngliche Fehler kann dabei als cause innerhalb des neuen Fehlerobjekts erhalten bleiben.
//
// Wir verwenden Error Wrapping innerhalb von fetchData(), um die von den untergeordneten Funktionen gelieferten Fehler in unsere eigenen Fehlerkategorien einzuordnen.
// Bei HTTP- und Validierungsfehlern können wir direkt unsere gewünschten Fehlerobjekte erzeugen, weil wir selbst entscheiden, wann und welcher Fehler geworfen wird.
// Unser Type Guard ist zwar ebenfalls eine Funktion, die grundsätzlich einen Fehler werfen könnte, liefert in den vorgesehenen Validierungsfällen aber lediglich true oder false.
//
// Der Unterschied zwischen throw error und throw new NetworkError(...) ist nicht, dass error zwangsläufig eine Instanz der Elternklasse Error ist.
// error besitzt im catch-Block zunächst den Typ unknown und könnte beispielsweise ein TypeError, SyntaxError, String oder auch bereits ein NetworkError sein.
//
// throw error wirft exakt den ursprünglich aufgefangenen Wert erneut.
// throw new NetworkError(...) erzeugt und wirft dagegen ein neues Objekt unserer eigenen Fehlerklasse.
//
// Erklärung von cause:
//
// constructor(message: string, cause?: unknown)
// cause ist optional, da nicht bei jedem neu erzeugten Fehler eine ursprüngliche Fehlerursache vorhanden sein muss.
// cause besitzt den Typ unknown, da JavaScript beliebige Werte werfen kann.
//
// super(message, { cause })
// Hier rufen wir den Konstruktor der Elternklasse Error mit zwei Argumenten auf.
// Das erste Argument ist unsere Fehlermeldung.
// Das zweite Argument ist ein Optionsobjekt mit der ursprünglichen Fehlerursache.
//
// { cause } ist die verkürzte Schreibweise für { cause: cause }.
//
// Die Elternklasse übernimmt die Initialisierung der Properties message und cause.
// Wir müssen cause deshalb nicht erneut als Member unserer Kinderklasse definieren.
//
// Wenn der ursprüngliche Fehler ein Objekt ist, wird dessen Referenz innerhalb der cause-Property gespeichert. Es wird keine Kopie des ursprünglichen Fehlerobjekts erzeugt.
//
// Da cause den Typ unknown besitzt, müssen wir auch diese Property zunächst narrowen, bevor wir auf cause.message zugreifen können.
//
// Beispiel:
// if (error instanceof NetworkError) {
//     if (error.cause instanceof Error) {
//         console.error(error.cause.message);
//     }
// }
//
// Der Vorteil für das Debugging ist, dass die ursprüngliche Fehlermeldung und beispielsweise der ursprüngliche Stack Trace erhalten bleiben, obwohl wir ein neues, spezifischeres Fehlerobjekt weiterwerfen.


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

// Antwort: Ein catch-Block fängt sämtliche Fehler auf, die ihn aus seinem zugehörigen try-Block erreichen. Er unterscheidet nicht automatisch danach, an welcher Stelle der Fehler entstanden ist.
//
// In der gezeigten Implementierung würden deshalb alle vier Fehlerarten durch denselben catch-Block aufgefangen und in einen NetworkError umgewandelt.
//
// Bei HTTP 404 würde das Promise von fetch() zunächst fulfilled werden.
// Anschließend würde innerhalb der if-Bedingung ein HttpError geworfen.
// Da sich diese Anweisung innerhalb des großen try-Blocks befindet, würde der catch-Block den HttpError auffangen und stattdessen einen NetworkError werfen.
//
// Dasselbe würde bei einem ValidationError oder einem Fehler von response.json() passieren.
// Wir würden also Fehler falsch kategorisieren.
//
// Deshalb begrenzen wir die try/catch-Blöcke auf die jeweiligen Operationen, deren Fehler wir kategorisieren wollen:
// - Einen try/catch-Block für await fetch(url).
// - Einen separaten try/catch-Block für await response.json().
//
// Die manuell geworfenen HttpError- und ValidationError-Objekte befinden sich bewusst außerhalb dieser Blöcke.
//
// Da let und const einen Block Scope besitzen, könnten wir auf eine innerhalb des try-Blocks deklarierte Variable außerhalb dieses Blocks nicht mehr zugreifen.
// Deshalb deklarieren wir response und data vor den jeweiligen try-Blöcken und weisen ihnen innerhalb der Blöcke einen Wert zu.
//
// Beispiel:
// let response: Response;
// try {
//     response = await fetch(url);
// } catch (error) {
//     throw new NetworkError("Anfrage fehlgeschlagen", error);
// }
//
// Durch Control Flow Analysis erkennt TypeScript, dass es zwei mögliche Kontrollflusspfade gibt:
// Entweder ist die Zuweisung an response erfolgreich und die Funktion wird normal fortgesetzt.
// Oder durch await wird ein Fehler geworfen, der catch-Block wird ausgeführt und durch dessen throw wird dieser Kontrollflusspfad beendet.
//
// Die nachfolgenden Anweisungen können deshalb nur erreicht werden, wenn response erfolgreich ein Wert zugewiesen wurde.
//
// Ein gemeinsamer try/catch-Block wäre grundsätzlich ebenfalls möglich, sofern wir darin korrekt zwischen den verschiedenen Fehlerquellen unterscheiden. Unsere separaten Blöcke machen die Kategorisierung allerdings einfacher und eindeutiger.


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

// Antwort: Die Funktion kombiniert unsere generische API-Funktion und Runtime-Validierung aus Konzept 62 mit den eigenen Fehlerklassen und der differenzierten Fehlerbehandlung aus Konzept 63.
//
// 1. Generischer Validator-Typ:
// type Validator<T> = (value: unknown) => value is T;
// Dieser generische Funktionstyp beschreibt die Signatur der übergebenen spezifischen Type Guards.
//
// 2. Funktionsaufruf:
// fetchData() nimmt eine URL und einen konkreten Type Guard entgegen, beispielsweise isUser.
// TypeScript inferiert T anhand des Type Predicates des übergebenen Type Guards.
// Bei isUser wird T beispielsweise als User inferiert und der Rückgabetyp ist für diesen Aufruf Promise<User>.
//
// 3. HTTP-Anfrage:
// Durch fetch(url) wird die HTTP-Anfrage gestartet.
// Wird das Promise von fetch() fulfilled, erhalten wir durch await ein Response-Objekt.
// Wird es rejected, wird durch await innerhalb von fetchData() ein Fehler geworfen. Wir fangen diesen auf und werfen einen NetworkError mit dem ursprünglichen Fehler als cause.
//
// 4. HTTP-Statusprüfung:
// Durch response.ok überprüfen wir, ob der HTTP-Status erfolgreich ist.
// Ist response.ok false, werfen wir direkt selbst einen HttpError und speichern den HTTP-Statuscode als zusätzliche Property.
//
// 5. JSON-Verarbeitung:
// Durch response.json() wird der Body eingelesen und dessen JSON-Inhalt geparst.
// Die erhaltenen Daten behandeln wir auf der Type-Ebene zunächst als unknown.
// Wird das Promise von response.json() rejected, fangen wir den durch await geworfenen Fehler auf und werfen einen ParseError mit der ursprünglichen cause.
//
// 6. Runtime-Validierung:
// Durch validator(data) wird zur Runtime der tatsächlich übergebene spezifische Type Guard ausgeführt.
// Gibt dieser false zurück, werfen wir selbst einen ValidationError.
//
// 7. Narrowing und Rückgabe:
// TypeScript erkennt anhand des Type Predicates und der Control Flow Analysis, dass return data ausschließlich dann erreicht werden kann, wenn die Runtime-Validierung erfolgreich war.
// Deshalb wird data auf T genarrowed und kann ohne Type Assertion zurückgegeben werden.
// Das Promise von fetchData() wird bei den hier betrachteten JSON-Daten mit dem validierten Wert erfüllt.
//
// Promise-Zustände bei den vier Fehlerquellen:
//
// Netzwerkfehler:
// fetch(): rejected.
// response.json(): nicht aufgerufen.
// fetchData(): rejected mit NetworkError.
//
// HTTP-Fehler:
// fetch(): fulfilled.
// response.json(): nicht aufgerufen.
// fetchData(): rejected mit HttpError.
//
// Parsing-Fehler:
// fetch(): fulfilled.
// response.json(): rejected.
// fetchData(): rejected mit ParseError.
//
// Validierungsfehler:
// fetch(): fulfilled.
// response.json(): fulfilled.
// fetchData(): rejected mit ValidationError.
//
// Die bereits settled Promises können ihre Zustände nicht nachträglich verändern. Ein späterer Validierungsfehler kann daher die bereits erfüllten Promises von fetch() und response.json() nicht nachträglich rejecten.
//
// Unsere spezifischen Type Guards müssen wir weiterhin implementieren, weil T ausschließlich auf der Type-Ebene existiert und nicht selbst zur Runtime zur Validierung verwendet werden kann.
// fetchData() kennt die konkrete Datenstruktur nicht, sondern delegiert deren Überprüfung an die übergebene Type-Guard-Funktion.
//
// In unserem Lernbeispiel kategorisieren wir sämtliche Rejections von fetch() als NetworkError und sämtliche Rejections von response.json() als ParseError. In einer größeren Anwendung könnten diese Ursachen noch differenzierter behandelt werden.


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

// Antwort: Wir haben drei unterschiedliche Funktionsebenen, über die der Fehler propagiert wird.
//
// Ebene 3: fetch()
//
// Bei der HTTP-Anfrage entsteht ein Netzwerkproblem.
// Das Promise von fetch() wird mit einem TypeError rejected.
// Da wir dieses Promise innerhalb von fetchData() awaiten, wird der TypeError innerhalb von fetchData() geworfen.
//
// Ebene 2: fetchData()
//
// Der lokale catch-Block fängt den TypeError auf.
// Wir erzeugen durch throw new NetworkError("Anfrage fehlgeschlagen", error) ein neues spezifisches Fehlerobjekt und werfen es.
// Der ursprüngliche TypeError bleibt innerhalb der cause-Property erhalten.
// Da der neue NetworkError nicht erneut lokal aufgefangen wird, wird das eigene Promise von fetchData() mit diesem NetworkError rejected.
//
// Ebene 1: main()
//
// Durch await fetchData(...) wird der NetworkError innerhalb von main() geworfen.
// Da sich das await innerhalb des try-Blocks befindet, wird der zugehörige catch-Block ausgeführt.
// Die Bedingung error instanceof NetworkError ergibt true und wir geben die Fehlermeldung aus.
// Da wir keinen weiteren Fehler werfen und main() anschließend normal beendet wird, wird das eigene Promise von main() mit undefined erfüllt.
//
// Zusammenfassung der Promise-Zustände:
// fetch(): rejected mit TypeError.
// fetchData(): rejected mit NetworkError.
// main(): fulfilled mit undefined.
//
// Der durch main().catch(console.error) registrierte Rejection-Handler auf der Top-Level-Ebene wird in diesem Fall nicht ausgeführt.
// Er würde ausgeführt werden, wenn das eigene Promise von main() rejected wird, beispielsweise weil wir einen Fehler innerhalb von main() nicht auffangen oder erneut werfen.
//
// Warum fangen wir den Fehler auf zwei verschiedenen Ebenen auf?
//
// fetchData() besitzt die Verantwortlichkeit, die Fehler zu erkennen und zu kategorisieren. Die Funktion fängt automatisch durch await geworfene Fehler lokal auf, erzeugt spezifische Fehler und propagiert diese weiter.
// main() besitzt dagegen die Verantwortlichkeit, die kategorisierten Fehler aufzufangen und abhängig von der Fehlerart konkret darauf zu reagieren.
//
// Diese Trennung unterschiedlicher Verantwortlichkeiten bezeichnet man als Separation of Concerns.
//
// Die Reihenfolge der instanceof-Bedingungen ist wichtig, da unsere spezifischen Fehlerklassen von Error erben.
// Würden wir zuerst error instanceof Error überprüfen, wäre diese Bedingung auch bei einem HttpError oder NetworkError erfüllt.
// Die spezifischeren else-if-Blöcke würden deshalb nicht mehr erreicht werden.
//
// Wir überprüfen daher zuerst die spezifischen Kinderklassen und anschließend die allgemeine Elternklasse Error.
// Der letzte else-Block behandelt sonstige geworfene Werte, die keine Instanz von Error sind.
//
// Bei einem HttpError können wir zusätzlich anhand der eigenen status-Property unterscheiden, beispielsweise durch switch (error.status).
// Dadurch könnten wir bei 401 eine Anmeldung verlangen, bei 404 eine Meldung über die fehlende Ressource anzeigen oder bei 500 auf einen Serverfehler reagieren.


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

// Antwort: Der generische Typparameter T eines gewöhnlichen JavaScript-Promises beschreibt ausschließlich den Typ des Wertes, mit dem das Promise erfolgreich erfüllt wird.
//
// Promise<User> bedeutet deshalb, dass wir bei erfolgreichem Awaiten einen Wert vom Typ User erhalten.
// Es beschreibt nicht, mit welchem Rejection-Grund das Promise möglicherweise rejected wird.
//
// Die standardmäßige TypeScript-Definition von Promise besitzt nur einen generischen Typparameter für den erfolgreichen Wert.
// Deshalb ist Promise<User, HttpError> nicht möglich.
// JavaScript kann außerdem grundsätzlich beliebige Werte werfen.
//
// Unsere generische API-Funktion besitzt weiterhin den Rückgabetyp Promise<T>, obwohl sie unterschiedliche Fehler werfen kann.
// Die geworfenen Fehler sind keine regulären erfolgreichen Rückgabewerte der Funktion.
//
// Unterschied zwischen new, return und throw:
//
// 1. new HttpError("Not Found", 404):
// Es wird lediglich ein Error-Objekt erzeugt.
// Die weitere Programmausführung wird nicht unterbrochen.
// Das Erzeugen allein verursacht keine Rejection und verändert den Rückgabetyp der Funktion nicht.
// Es wird dadurch kein catch-Block ausgeführt.
//
// 2. return new HttpError("Not Found", 404):
// Das erzeugte Error-Objekt wird als regulärer Wert zurückgegeben.
// Die Funktion wird durch return beendet und ihr Promise wird mit diesem Error-Objekt fulfilled.
// Der Rückgabetyp muss diesen erfolgreichen Wert zulassen, beispielsweise Promise<HttpError> oder Promise<User | HttpError>.
// Durch await erhält der Aufrufer das Error-Objekt als regulären Wert.
// Ein catch-Block wird dadurch nicht ausgeführt.
// Der Aufrufer muss den erhaltenen Wert gegebenenfalls durch eine if-Bedingung und instanceof überprüfen.
//
// 3. throw new HttpError("Not Found", 404):
// Das erzeugte Error-Objekt wird geworfen und der normale Kontrollfluss unterbrochen.
// Wird dieser Fehler nicht lokal aufgefangen, wird das eigene Promise der async-Funktion rejected.
// Der geworfene Fehler muss nicht im Rückgabetyp der Funktion angegeben werden, da er kein erfolgreicher Rückgabewert ist.
// Die Funktion kann beispielsweise weiterhin Promise<User> als Rückgabetyp besitzen.
// Durch await wird der Rejection-Grund innerhalb der aufrufenden Funktion geworfen.
// Befindet sich dieses await innerhalb eines try-Blocks, kann der entsprechende catch-Block den Fehler auffangen.
//
// Entscheidend ist deshalb nicht, dass es sich um ein Error-Objekt handelt, sondern ob wir dieses Objekt lediglich erzeugen, als regulären Wert zurückgeben oder tatsächlich werfen.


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

// Antwort: Der generische Result-Typ ist eine Discriminated Union, mit der wir sowohl erfolgreiche Daten als auch erwartete Fehler explizit als reguläre Rückgabewerte modellieren können.
//
// T beschreibt den Typ der erfolgreichen Daten.
// E beschreibt den Typ des Fehlers.
// success ist die Discriminant-Property, anhand derer TypeScript zwischen den beiden Varianten unterscheiden kann.
//
// Der Rückgabetyp Promise<Result<T, ApiError>> bedeutet, dass das Promise bei normaler Beendigung der Funktion mit einem Result-Objekt erfüllt wird.
// Dieses Result-Objekt kann entweder erfolgreiche Daten vom Typ T oder einen Fehler vom Typ ApiError enthalten.
//
// Erfolgsfall:
// return { success: true, data };
//
// Fehlerfall:
// return { success: false, error: new ValidationError("Ungültige Daten") };
//
// In beiden Fällen wird das Promise fulfilled, da wir jeweils einen regulären Wert zurückgeben und keinen Fehler werfen.
// Ein Result-Objekt mit success: false beschreibt also einen fachlichen Fehler, aber keine Promise-Rejection.
//
// Automatisch entstehende Rejections von fetch() und response.json() müssen wir weiterhin lokal auffangen.
// Anstatt innerhalb der catch-Blöcke einen neuen Fehler zu werfen, erzeugen wir ein Result-Objekt, welches unseren spezifischen Fehler enthält, und geben dieses zurück.
//
// Beispiel:
// try {
//     response = await fetch(url);
// } catch (error) {
//     return {
//         success: false,
//         error: new NetworkError("Anfrage fehlgeschlagen", error)
//     };
// }
//
// Das Promise von fetch() bleibt rejected.
// Das eigene Promise unserer Result-basierten API-Funktion wird dagegen fulfilled, weil wir den Fehler aufgefangen und einen regulären Wert zurückgegeben haben.
//
// Bei den manuell erkannten HTTP- und Validierungsfehlern können wir direkt ein entsprechendes Result-Objekt zurückgeben, anstatt einen Fehler zu werfen.
//
// Beim Aufrufer:
//
// const result = await fetchDataResult(userUrl, isUser);
//
// if (result.success) {
//     console.log(result.data.name);
// } else {
//     console.error(result.error.message);
// }
//
// TypeScript inferiert für result den Typ Result<User, ApiError>.
// Durch die Überprüfung der success-Property wird im Erfolgszweig auf die Variante mit data und im Fehlerzweig auf die Variante mit error genarrowed.
//
// Innerhalb des Fehlerzweigs können wir anschließend durch instanceof zwischen unseren konkreten Fehlerklassen unterscheiden.
//
// Eine Result-basierte async-Funktion kann trotzdem rejected werden, wenn beispielsweise ein unerwarteter Fehler geworfen und nicht aufgefangen wird.
// Der Result-Typ verhindert selbst keine Promise-Rejections.
//
// Vergleich der beiden Ansätze:
//
// Exception-basierter Ansatz:
// - Rückgabetyp: Promise<T>.
// - Erwartete API-Fehler werden durch throw weitergegeben.
// - Das Promise wird bei einem unbehandelten Fehler rejected.
// - await wirft beim Aufrufer den Rejection-Grund.
// - Fehler werden durch try/catch und Narrowing behandelt.
// - Der Typ des Rejection-Grundes ist nicht explizit im Promise-Typ modelliert.
// - Fehler können durch Promise-Rejections und await über mehrere Funktionsebenen propagiert werden.
//
// Result-basierter Ansatz:
// - Rückgabetyp: Promise<Result<T, ApiError>>.
// - Erwartete API-Fehler werden als reguläre Werte zurückgegeben.
// - Das Promise wird sowohl im Erfolgsfall als auch bei entsprechend behandelten API-Fehlern fulfilled.
// - await liefert das Result-Objekt.
// - Fehler werden beispielsweise durch if/else anhand der success-Property behandelt.
// - Der erwartete Fehlertyp ist explizit im Result-Typ modelliert.
// - Fehlerwerte müssen bewusst überprüft und gegebenenfalls weitergegeben werden.
//
// Für Konzept 63 konzentrieren wir uns auf den Exception-basierten Ansatz. Der Result-basierte Ansatz ist eine alternative Möglichkeit, die wir bereits bei unseren Async-Konzepten behandelt haben.