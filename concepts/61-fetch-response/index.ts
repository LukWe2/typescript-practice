// 1.

async function loadPost(id: number): Promise<unknown> {

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!response.ok) {
        
        throw new Error(`Fehler bei der Anfrage: ${response.status}`);
    }

    const data: unknown = await response.json();

    return data;
}


// 2.

async function loadPost2(id: number): Promise<unknown> {

    const options: RequestInit = {

        method: "GET",
        headers: {

            Accept: "application/json"
        }
    };

    
    // 3. 
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, options);

    if (!response.ok){

        throw new Error(`Fehler bei der Anfrage!: ${response.status}`);
    }


    // 4.

    console.log(response.status);
    console.log(response.statusText);
    console.log(response.ok);
    console.log(response.url);
    console.log(response.redirected);


    // 5.

    const contentTypeHeaderFromResponseObject = response.headers.get("Content-Type");

    if (contentTypeHeaderFromResponseObject !== null){

        console.log(contentTypeHeaderFromResponseObject.toUpperCase());
    } else {

        console.log("Heder ist nicht vorhanden!");
    }


    // 6.

    const hasCacheControlHeader = response.headers.has("Cache-Control");

    console.log(hasCacheControlHeader);


    // 7.

    response.headers.forEach((headerValue, headerName) => {

        console.log(`${headerName}: ${headerValue}`);
    });


    // 8.

    console.log(`Body used before reading body?: ${response.bodyUsed}`);

    const dataAsJSObject: unknown = await response.json();

    console.log(`Body used after reading body?: ${response.bodyUsed}`);

    return dataAsJSObject;
}



// 9.

async function loadPostAsText(id: number): Promise<string> {

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!response.ok){

        throw new Error(`Fehler bei der Anfrage!: ${response.status}`);
    }

    const dataAsString = await response.text();

    return dataAsString;
}


// 10.

async function loadPostBothFormats(id: number): Promise<{ json: unknown; text: string }> {

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    if (!response.ok){

        throw new Error(`Fehler bei der Anfrage!: ${response.status}`);
    }

    // Das Response Objekt wird geclont, davon gibt es nach dieser Ausfürhung zwei, aber immernoch nur eine HTTP-Request!
    const clonedResponse = response.clone();

    const data: unknown = await response.json();

    const text: string = await clonedResponse.text();

    return {

        json: data,
        text: text
    };
}


// 11.

async function testBodyConsumption(): Promise<void> {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/2"
    );

    if (!response.ok) {
        throw new Error(`Fehler bei der Anfrage: ${response.status}`);
    }

    try {
        const data: unknown = await response.json();

        const text = await response.text();

    } catch (error) {
        console.error("Body wurde bereits verwendet:", error);
    }

    // TypeScript erkennt diesen Fehler nicht zur Compile Time,
    // da sowohl json() als auch text() auf dem Typ Response
    // existieren und grundsätzlich aufgerufen werden dürfen.

    // Zur Runtime wurde der Datenstrom durch den ersten
    // Methodenaufruf allerdings bereits verbraucht.

    // Der Runtime-Zustand des Objekts verändert sich,
    // während dessen TypeScript-Typ weiterhin Response bleibt.
}


// 12.

async function main(): Promise<void> {

    try {
        const post01 = await loadPost(1);
        console.log(post01);

        const postWithHeaders = await loadPost2(1);
        console.log(postWithHeaders);

        const post02AsText = await loadPostAsText(2);
        console.log(post02AsText);

        const post03AsBoth = await loadPostBothFormats(3);
        console.log(post03AsBoth);

        // gibt nichts zurück also ein Promise<void>, wäre undefined wenn in Variable gespeichert und ausgegeben
        // Korrektur: Die Funktion gibt durchaus etwas zurück, nämlich ein Promise. Dieses wird bei erfolgreichem Abschluss lediglich mit undefined erfüllt.
        /*
        const result = testBodyConsumption();
        // Typ: Promise<void>
        // Tatsächlicher Wert: Promise-Objekt

        //////////////////////////////////////////

        const result = await testBodyConsumption();
        // Typ: void
        // Tatsächlicher Wert bei erfolgreicher Erfüllung: undefined
        */
        await testBodyConsumption();

    } catch (error) {

        console.error("Fehler beim Laden der Daten:", error);
    }


    // 14.

    try {
        const invalidPost = await loadPost(99999);

        console.log(invalidPost);

    } catch (error) {
        console.error("Erwarteter HTTP-Fehler:", error);
    }
}

// 13.

main().catch(console.error);




























































// 1. Welche beiden Parameter besitzt die fetch()-Funktion
// und welche Aufgabe haben diese?
//
// Antwort: Der erste Parameter ist input, welcher festlegt, an welches Ziel die HTTP Anfrage ausgeführt wird. input ist vom Typ her ein Union Type und kann entweder ein URL Objekt sein oder ein RequestInfo Objekt.
// RequestInfo ist wiederum auch ein Union Type und kann ein Request Objekt oder ein string sein. Somit kann input entweder ein URL Objekt, ein Request Objekt oder ein String (direkt die URL als String) sein.
// Der zweite Parameter ist init und ist optional. init ist vom Typ her ein RequestInit. Mit diesem Parameter kann man wenn man ihn angibt die HTTP-Anfrage konfigurieren.
// RequestInit ist ein Interface und besitzt mehrere optionale Parameter, darunter method, headers, body, signal usw., die man angeben kann und dadurch die HTTP Request konfigurieren kann.

// Antwort: Inhaltlich vollständig richtig. Die vereinfachte Signatur von fetch() lautet:
//
// function fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
//
// RequestInfo ist wiederum ein Union Type aus Request und string. Somit kann input ein Request-Objekt, ein URL-Objekt oder ein String sein.
// Kleine sprachliche Präzisierung: RequestInfo ist selbst kein Objekttyp, sondern ein Union Type, der auch einen primitiven String zulässt.
// RequestInit ist ein Interface mit verschiedenen optionalen Properties (nicht Parametern), beispielsweise method, headers, body und signal.
// Der optionale zweite Parameter init ermöglicht es, die HTTP-Anfrage entsprechend zu konfigurieren.


// 2. Was ist RequestInit und warum müssen wir den zweiten
// Parameter von fetch() nicht zwingend angeben?
//
// Antwort: RequestInit ist ein Interface, dessen Typ der zweite Parameter init von der fetch()-Methode besitzt. Der Parameter ist optional, deswegen muss man ihn nicht zwingend angeben.
// Für den init Parameter kann man ein Objekt vom Typ RequestInit erstellen wie {method: "GET"} also insgesamt dann fetch(url, {method: "GET"}), und konfigurieren somit die HTTP Methode.
// Die HTTP Methode ist standardmäßig wenn man für init kein Objekt mit der Property method explizit festlegt "GET".
// Allgemein gilt also: Das Objekt, das man als zweites Argument übergibt, entspricht dem Typ RequestInit.
// Mit der headers-Property des Objekts was man für init angibt kann man spezifizieren welches Datenformat man vom Server bevorzugt erhalten möchte, z.B. mit: fetch(url, {method: "GET", headers: {Accept: "application/json"}})
// wobei das Objekt was wir für init angeben vom Typ des Interface RequestInit sein muss und man hier die HTTP Methode (mit Property method) und eben ein Header (headers: {...}) der sagt dass man bevorzugt JSON-Daten vom Server bekommen möchte.

// Antwort: Sehr gut. RequestInit ist ein Interface, das die möglichen Konfigurationseinstellungen einer HTTP-Anfrage beschreibt. Der zweite Parameter init von fetch() ist durch das Fragezeichen optional.
//
// Wir können das Konfigurationsobjekt entweder direkt als Argument übergeben:
//
// fetch(url, {
//     method: "GET",
//     headers: {
//         Accept: "application/json"
//     }
// });
//
// Oder wir können es separat definieren:
//
// const options: RequestInit = {
//     method: "GET",
//     headers: {
//         Accept: "application/json"
//     }
// };
//
// fetch(url, options);
//
// Beide Varianten führen zur gleichen Request-Konfiguration.
// Wenn wir einen URL-String oder ein URL-Objekt ohne eine explizite HTTP-Methode übergeben, verwendet fetch() standardmäßig GET.
// Wenn wir dagegen ein bereits konfiguriertes Request-Objekt übergeben, kann dieses bereits eine andere HTTP-Methode festlegen.


// 3. Was passiert bei folgendem Code?
/*
const response = await fetch(url, {
    method: "GET",
    headers: {
        Accept: "application/json"
    }
});
*/
// Antwort: Man gibt die optionale init Property als zweiten Parameter in Form eines Objekts mit bestimmten Properties an, welches vom Typ dem Interface RequestInit enstprechen muss.
// Das Interface RequestInit spezifiziert mehrere Properties mit der man die HTTP Anfrage konfigurieren kann, heir sind method und headers angegeben.
// Mit method gibt man die HTTP Methode an, hier "GET" also dass man Daten vom Server erhalten möchte (nicht einfügen, verändern oder löschen was die anderen Methoden sind: POST, PUT, PATCH, DELETE).
// Man schickt hier noch ein header mit der Anfrage in der man angibt dass man bevorzugt JSON als Antwort haben möchte. Im Header kann man noch viele weitere Konfigurationen festlegen wie Content-Type,
// .
// Antwort: Richtig. Der zweite Parameter init (keine Property, sondern ein Funktionsparameter) erhält hier ein Objekt, das mit dem Interface RequestInit kompatibel ist.
// Über method wird die HTTP-Methode auf GET festgelegt. Über headers wird der HTTP-Header Accept mit dem Wert application/json mitgeschickt.
// Damit teilen wir dem Server mit, dass wir eine Antwort im JSON-Format bevorzugen. Der Server muss diesen Wunsch allerdings nicht zwingend erfüllen.
//
// fetch() startet die entsprechend konfigurierte HTTP-Anfrage und gibt ein Promise<Response> zurück.
// Durch await pausiert die aufrufende asynchrone Funktion und wartet auf die Erfüllung dieses Promises.
// Bei erfolgreicher Erfüllung wird das tatsächliche Response-Objekt in der Variable response gespeichert.


// 4. Was ist der Unterschied zwischen den HTTP-Headers
// Accept und Content-Type?
//
// Antwort: Accept spezifiziert welche Art von Daten man in der HTTP Request erhalten möchte, mit Content-Type kann man dem Server sagen, welches Datenformat der mitgeschickte Body enthält
// was bei GET nicht relevant ist weil man hier Daten anfragt und keinen Body an den Server mit der HTTP Anfrage schickt.

// Antwort: Genau richtig. Eine kleine sprachliche Präzisierung: Accept spezifiziert bei einem HTTP Request, welches Datenformat der Client in der darauf folgenden HTTP Response bevorzugt erhalten möchte.
//
// Accept:
// Beschreibt, welche Medien- bzw. Datenformate der Empfänger als Antwort akzeptiert oder bevorzugt.
//
// Content-Type:
// Beschreibt, welches Medien- bzw. Datenformat der tatsächlich übermittelte Body besitzt.
//
// Content-Type kann sowohl in einem HTTP Request als auch in einer HTTP Response enthalten sein.
// Bei einem GET-Request mit fetch() wird kein Body mitgeschickt, weshalb wir normalerweise keinen Content-Type-Request-Header benötigen.
// Die HTTP Response eines GET-Requests kann dagegen beispielsweise den Content-Type application/json besitzen.
//
// Beispiel:
// Request-Header:  Accept: application/json
// Response-Header: Content-Type: application/json


// 5. Was ist der Unterschied zwischen den Headers, die wir
// über RequestInit an fetch() übergeben, und response.headers?
//
// Antwort: Der Unterschied ist dass das erstere die Headers sind, die man festlegt für die Anfrage und an den Server schickt, zweiteres ist eine Abfrage mit der man die Headers abfragt die
// mit der Antwort des Servers kommen. Das eine ist also die Header der HTTP Request, das andere die Header der HTTP Response.

// Antwort: Vollständig richtig. Über die headers-Property des RequestInit-Objekts konfigurieren wir die HTTP-Headers, die wir mit unserer Anfrage an den Server senden möchten.
// Über response.headers greifen wir dagegen auf die verfügbaren HTTP-Headers der vom Server erhaltenen Antwort zu.
//
// response.headers ist dabei eine Property des Response-Objekts und besitzt den Typ Headers. Es handelt sich nicht um einen weiteren HTTP-Request.
// Das Headers-Objekt stellt eigene Methoden wie get(), has() und forEach() bereit, mit denen wir die erhaltenen Headers verarbeiten können.


// 6. Welche Typen besitzen folgende Properties?
//
// response.status
// response.statusText
// response.ok
// response.url
// response.redirected
// response.headers
// response.bodyUsed
//
// Antwort: number, string, boolean, string, boolean, Headers (kein normales JavaScript-objekt, sondern Objekt vom Typ Headers, das eigene Methoden bereitstellt), boolean.

// Antwort: Vollständig richtig. Alle Typen wurden korrekt zugeordnet.
//
// response.status     -> number
// response.statusText -> string
// response.ok         -> boolean
// response.url        -> string
// response.redirected -> boolean
// response.headers    -> Headers
// response.bodyUsed   -> boolean
//
// Zusätzlich:
// response.body       -> ReadableStream<Uint8Array> | null
//
// Das Headers-Objekt ist ebenfalls ein JavaScript-Objekt, allerdings eine Instanz der Headers-Klasse mit speziellen Methoden und nicht einfach ein gewöhnliches Objektliteral.
// Die genannten Properties sind in der TypeScript-Typdefinition von Response als readonly deklariert.


// 7. Was machen response.headers.get() und
// response.headers.has()?
// Welche Rückgabetypen besitzen die beiden Methoden?
//
// Antwort: - Mit der Funktion .get() kann man den Wert eines bestimmten Headers abfragen, der in der HTTP Response enthalten ist. Da ein bestimmter Header auch nicht existieren kann bei einer Antwort,
// ist der Typ des Rückgabewerts von get() gleich "string | null". Man könnte also const contentType = response.headers.get("Content-Type") schreiben, was den Wert des Content-Type Headers der HTTP Antwort
// in contentType speichert, also welches Datenformat der mitgeschickte Body der Response hat. Nicht jede Response muss diesen Header aber haben und kann deswegen auch null sein.
// - Mit .has() kann man allgemein prüfen, ob eine HTTP Response überhaupt einen Header einer bestimmten Art enthält. Der Rückgabewert ist einfach vom Typ boolean.
//

// Antwort: Vollständig richtig.
//
// Die Methode get() besitzt folgende Signatur:
//
// get(name: string): string | null;
//
// Wenn der angefragte Header vorhanden und zugänglich ist, erhalten wir seinen Wert als String. Falls er nicht vorhanden ist, erhalten wir null.
//
// Die Methode has() besitzt folgende Signatur:
//
// has(name: string): boolean;
//
// Sie prüft lediglich, ob ein Header mit dem angegebenen Namen vorhanden ist, und gibt entsprechend true oder false zurück.
// Beide Methoden sind synchron und geben ihre jeweiligen Ergebnisse direkt zurück. Wir benötigen deshalb kein await.
// Außerdem sind HTTP-Header-Namen nicht case-sensitive. get("Content-Type") und get("content-type") greifen somit auf denselben Header zu.


// 8. Warum besitzt contentType hier den Typ string | null?
/*
const contentType =
    response.headers.get("Content-Type");
*/
// Wie könnten wir anschließend Narrowing anwenden?
//
// Antwort: - Weil die response also das Response Objekt vom Header den Header auch nicht besitzen kann und somit die Abfrage null ergeben würde, somit wäre der Rückgabewert auch vom Typ null.
// - Man könnte mit "if (contentType !== null) { console.log(contentType.toUpperCase()) }" ganz normal narrowen und dann innerhalb den Wert benutzen.

// Antwort: Richtig. Da get() den Rückgabetyp string | null besitzt, inferiert TypeScript für die Variable contentType ebenfalls den Union Type string | null.
// Der Header muss nicht zwangsläufig vorhanden sein. Deshalb kann TypeScript zur Compile Time nicht davon ausgehen, dass contentType tatsächlich einen String enthält.
//
// Durch folgende Prüfung können wir Narrowing anwenden:
//
// if (contentType !== null) {
//     console.log(contentType.toUpperCase());
// }
//
// Auf der Type-Ebene erkennt TypeScript, dass contentType innerhalb des erfolgreichen if-Zweigs nur noch vom Typ string sein kann.
// Deshalb ist die String-Methode toUpperCase() dort erlaubt.
//
// Zur Runtime wird tatsächlich überprüft, ob der von get() zurückgegebene Wert ungleich null ist. Nur wenn diese Bedingung erfüllt ist, wird der Funktionsaufruf ausgeführt.


// 9. Was passiert bei folgendem Code und welche Argumente
// erhält die Callback-Funktion?
/*
response.headers.forEach((value, key) => {
    console.log(`${key}: ${value}`);
});
*/
// Antwort: - Bei diesem Code werden alle Header des response Objekts durchlaufen und ausgegeben. Dabei ist key der Name des aktuellen Headers und value der Wert des aktuellen Headers.
// - Die Callback-Funktion enthält die Argumente value und key, welche beide vom Typ string sind und eben den Namen und Wert des aktuell iterierten Headers darstellen.

// Antwort: Vollständig richtig. Die Methode forEach() des Headers-Objekts ruft die übergebene Callback-Funktion für jeden verfügbaren Header auf.
// Dabei übergibt forEach() der Callback-Funktion den Wert und den Namen des aktuell verarbeiteten Headers.
//
// value: string -> Wert des aktuellen Headers.
// key: string   -> Name des aktuellen Headers.
//
// Wichtig ist hier die Reihenfolge der Parameter: Zuerst wird der Wert, anschließend der Header-Name übergeben.
//
// Tatsächlich kann der Callback noch einen dritten Parameter erhalten, nämlich das Headers-Objekt selbst:
//
// response.headers.forEach((value, key, headers) => {
//     console.log(`${key}: ${value}`);
// });
//
// Wir müssen diesen dritten Parameter aber nicht verwenden.
// TypeScript kann die Parametertypen des Callbacks durch Contextual Typing automatisch inferieren.
// forEach() selbst arbeitet synchron und gibt void zurück. Die Methode erzeugt also kein neues Array mit Ergebnissen.


// 10. Warum muss der Body noch nicht vollständig heruntergeladen
// sein, wenn das Promise von fetch() bereits fulfilled ist?
//
// Was ist ein ReadableStream in diesem Zusammenhang?
//
// Antwort: - Weil wir das Reponse Objekt schon erhalten, sobald die HTTP-Response den Statuscode und die Headers enthält, der Body muss noch NICHT vollständig heruntergeladen sein zu diesem Zeitpunkt.
// - Deshalb besitzt die body-Property des Reponse-Objekts den Typ "ReadableStream | null". Ein Readable Stream ist ein lesbarer Datenstrom, über den Daten nach und nach bereitgestellt werden können.
// - D.h. der Client sendet die HTTP-Request an den Server, dieser schickt den Statuscode und die Headers der Response und das Promise der fetch() Funktion ist erfüllt und das Response Objekt verfügbar,
// obwohl der Body des Response-Objekts also die Daten noch in Teilen übersendet werden können.
// - Deshalb benutzt man dann const data = await response.json(), weil die Funktion ein Promise zurückgibt und auf dieses gewartet werden kann und das vollständige Einlesen des Bodys weitere Zeit benötigen kann.

// Antwort: Sehr gut. Der gesamte Ablauf wurde richtig verstanden.
//
// Das Promise von fetch() kann bereits erfüllt werden, sobald die HTTP-Antwort einschließlich des Statuscodes und der Headers verfügbar ist.
// Der Body muss zu diesem Zeitpunkt noch nicht vollständig heruntergeladen worden sein.
//
// Ein ReadableStream ist ein lesbarer Datenstrom, über den Daten nach und nach bereitgestellt und verarbeitet werden können.
// Der genaue Typ von response.body lautet in den üblichen TypeScript-Web-Typdefinitionen ReadableStream<Uint8Array> | null.
//
// Die einzelnen Datenteile bestehen somit aus Bytes, die nach und nach gelesen werden können.
//
// Durch response.json() wird dieser Datenstrom vollständig eingelesen und anschließend als JSON geparst. Weil das Einlesen weitere Zeit benötigen kann, gibt response.json() ein Promise zurück.
//
// Wir unterscheiden deshalb:
//
// await fetch(url)       -> Warten auf die Verfügbarkeit des Response-Objekts.
// await response.json()  -> Warten auf das vollständige Einlesen und erfolgreiche Parsen des Bodys.
//
// Wichtig: Der Body kann bei kleinen Responses bereits vollständig verfügbar sein, wenn fetch() erfüllt wird. Er muss es aber nicht sein.


// 11. Was ist der Unterschied zwischen:
//
// await response.json()
// await response.text()
//
// Welche Typen und tatsächlichen Werte erhalten wir jeweils?
//
// Antwort: - .json() und .text() sind beides Funktionen zum Auslesen des Bodys einer HTTP Response.
// - Wenn der Server den Body der Response als JSON schickt {"id": 1, "name": "Lukas"}, parst und wandelt .json() diesen in ein JavaScript Objekt {id: 1, name: "Lukas"} um.
// - response.text() liest den Body einfach als Text aus, die Objektform mit Properties wird dann einfach als String geschrieben wie "{"id: 1, "name": "Lukas"}".
// - Wenn man anschließend an .text() noch .parse() mit dem Ergebnis macht, wird der Text als JavaScript Objekt geparsed und man bekommt das gleiche wie wenn man resonse.json() geschrieben hätte.

// Antwort: Inhaltlich richtig. Allerdings fehlen die konkreten Rückgabetypen der Methoden und die Typen der Ergebnisse nach await.
//
// response.json()       -> Promise<any>
// await response.json() -> any
//
// response.text()       -> Promise<string>
// await response.text() -> string
//
// response.json() liest den Body vollständig ein und parst dessen JSON-Inhalt zu einem JavaScript-Wert. Bei deinem Beispiel erhalten wir dadurch ein JavaScript-Objekt:
//
// { id: 1, name: "Lukas" }
//
// response.text() liest den Body ebenfalls vollständig ein, interpretiert den Inhalt aber lediglich als Text. Wir erhalten somit beispielsweise folgenden String:
//
// '{"id": 1, "name": "Lukas"}'
//
// Wichtig: Der Body liegt vor dem Auslesen nicht bereits als JavaScript-Objekt vor, das durch text() wieder in einen String umgewandelt wird.
// response.text() liefert den als Text dekodierten Antwortinhalt, ohne diesen als JSON zu parsen.
//
// Wenn wir diesen String anschließend selbst parsen möchten, verwenden wir die statische Methode JSON.parse():
//
// const text = await response.text();
// const data: unknown = JSON.parse(text);
//
// JSON.parse() ist keine Methode des von response.text() zurückgegebenen Strings.
//
// Außerdem kann response.json() neben Objekten auch Arrays, Strings, Numbers, Booleans oder null als Erfüllungswert liefern.


// 12. Was ist der Unterschied zwischen:
//
// const data = await response.json();
//
// und:
/*
const text = await response.text();
const data = JSON.parse(text);
*/
// Welche Methoden sind asynchron und welche synchron?
//
// Antwort: - .json() ist asynchron, .text() ebenfalls, .parse() ist jedoch synchron
// - response.text() ist asynchron, da der Body zunächst vollständig eingelesen werden muss
// - JSON.parse() ist synchron, da der übergebene String bereits vollständig vorliegt
// - response.json() kombiniert das asynchrone Einlesen und das anschließende Parsen

// Antwort: Vollständig richtig.
//
// response.json() und response.text() sind Methoden, die Promises zurückgeben, weil der Body der HTTP-Response asynchron eingelesen wird.
//
// JSON.parse() arbeitet dagegen synchron. Der übergebene String liegt bereits vollständig im Arbeitsspeicher vor und wird direkt zu einem JavaScript-Wert geparst.
//
// Bei der ersten Variante:
//
// const data = await response.json();
//
// übernimmt response.json() sowohl das Einlesen des Bodys als auch das Parsen des JSON-Inhalts.
//
// Bei der zweiten Variante:
//
// const text = await response.text();
// const data = JSON.parse(text);
//
// übernehmen wir das Parsen des bereits eingelesenen Strings selbst durch einen zusätzlichen synchronen Methodenaufruf.
//
// Für einen gewöhnlichen gültigen JSON-Body erhalten wir mit beiden Varianten inhaltlich dieselben JavaScript-Daten.
// JSON.parse() kann bei ungültigem JSON direkt synchron einen Fehler werfen. Bei response.json() wird dagegen das zurückgegebene Promise rejected.


// 13. Warum funktioniert folgender Code zur Runtime nicht,
// obwohl TypeScript keinen Compile-Time-Fehler meldet?
/*
const response = await fetch(url);

const data: unknown = await response.json();
const text = await response.text();
*/
// Antwort: - Weil der Body der HTTP-Response ein Datenstrom ist und durch den ersten Aufruf von .json() wird dieser Datenstrom bereits eingelesen und verbraucht
// - Beim anschließenden Aufruf von .text() wird versucht, denselben Datenstrom erneut einzulesen was nicht möglich ist.

// Antwort: Die Runtime-Erklärung ist vollständig richtig. Es fehlt allerdings noch die Erklärung, warum TypeScript keinen Compile-Time-Fehler meldet.
//
// Zur Runtime:
// Durch response.json() wird der Body der HTTP-Response eingelesen und der zugehörige Datenstrom verbraucht.
// Beim anschließenden Aufruf von response.text() wird versucht, denselben bereits verbrauchten Body erneut einzulesen.
// Bei einer normalen Response mit Body ist das nicht möglich. Das Promise von response.text() wird deshalb rejected.
// Da wir dieses Promise mit await abwarten, wird an dieser Stelle ein Fehler geworfen, den wir mit try/catch auffangen können.
//
// Zur Compile Time:
// TypeScript kennt den Typ Response. Dieser Typ stellt sowohl die Methode json() als auch die Methode text() bereit.
// Beide Methodenaufrufe sind daher aus Sicht des Typsystems grundsätzlich erlaubt.
// TypeScript verfolgt anhand der gewöhnlichen Response-Typdefinition jedoch nicht, ob der Datenstrom durch einen vorherigen Methodenaufruf bereits verbraucht wurde.
//
// Der Runtime-Zustand des Response-Objekts verändert sich durch das Einlesen des Bodys, sein TypeScript-Typ bleibt aber weiterhin Response.
// Deshalb wird der Fehler erst zur Runtime erkannt.


// 14. Was macht response.bodyUsed und welche Werte
// erwarten wir bei den beiden Konsolenausgaben?
/*
const response = await fetch(url);

console.log(response.bodyUsed);

const data: unknown = await response.json();

console.log(response.bodyUsed);
*/
// Antwort: - bodyUsed ist ein Property des Response-Objekts vom Typ boolean, um zu erkennen, ob der Body bereits verwendet wurde
// - Bei der ersten Ausgabe erwartet man false, da die Response zwar angefragt wurde durch fetch(), der Body aber noch nicht verwendet wurde.
// - Bei der zweiten Ausgabe erwartet man dann true, weil nach dem Auslesen wurde der Datenstrom verbraucht
// - TypeScript verhindert diesen zweiten Methodenaufruf nicht zur Compile Time, weil beide Methoden auf dem Typ Response existieren wessen Objekt erst zur Runtime geliefert wird
// - Erst zur Runtime schlägt der zweite Aufruf also fehl
// - Man muss den Body mit einer asynchronen Funktion auslesen um diesen benutzen zu können, es reicht nicht die HTTP Response nur mit fetch() anzufragen.

// Antwort: Die grundlegende Erklärung und beide erwarteten Ausgaben sind richtig.
//
// response.bodyUsed ist eine readonly Property vom Typ boolean.
//
// Vor dem Auslesen des Bodys:
// console.log(response.bodyUsed); // false
//
// Nach dem erfolgreichen Auslesen des Bodys durch response.json():
// console.log(response.bodyUsed); // true
//
// Eine wichtige technische Präzisierung: bodyUsed zeigt an, ob der Datenstrom bereits verwendet (disturbed) wurde. Der Body muss dafür noch nicht vollständig eingelesen worden sein.
// bodyUsed sagt außerdem nicht aus, ob der Body bereits vollständig über das Netzwerk heruntergeladen wurde.
//
// Ein Body kann also bereits vollständig heruntergeladen worden sein und trotzdem noch bodyUsed === false besitzen, solange der Datenstrom noch nicht verwendet wurde.
//
// Deine Erklärung zur Compile Time und Runtime ist grundsätzlich richtig, gehört aber eigentlich zu Frage 13. In dem Codebeispiel dieser Frage wird der Body nur einmal ausgelesen.
// Der zweite Aufruf von console.log(response.bodyUsed) verursacht deshalb keinen Fehler. Die Property bodyUsed kann auch nach dem Auslesen des Bodys weiterhin gelesen werden.
//
// Außerdem müssen wir den Body nicht zwingend mit json() oder text() vollständig auslesen. Wir können die Daten grundsätzlich auch direkt über den ReadableStream schrittweise verarbeiten.


// 15. Was macht response.clone() und welchen Rückgabetyp
// besitzt diese Methode?
//
// Wird dabei ein weiterer HTTP-Request ausgeführt?
//
// Antwort: - .clone() ist wieder eine Funktion des Response Objekts, mit der man ein weiteres Response-Objekt erzeugen kann, dessen Body sepeart gelesen werden kann also nochmal sozusagen
// - Nachdem man also "const clonedResponse = response.clone();"" geschrieben hat, kann man zweimal den Body auslesen in zwei verschiedene Variablen: "const data1: unknown = await response.json();" und "const data2: unknown = await response.json();"
// - Das kann man benutzen wenn man den Body der Response sowohl als JSON als auch als Text auslesen möchte: "const data: unknown = await response.json();" und "const text = await clonedResponse.text();".
// - Dabei werden erzeugt zwar ein zweites Response-Objekt bzw. kopiert das zurückgegebene, aber es wird kein zweiter HTTP-Request ausgeführt.
// - Wichtig ist, dass erst .clone() aufgerufen werden muss, bevor der Body ausgelesen wird, auch das erste Mal. Wenn wir also zweimal den Body auslesen, kann nicht erst einmal ausgelesen, dann geklont und dann nochmal ausgelesen werden,
// es muss erst geklont und dann zweimal ausgelesen werden.

// Antwort: Die grundlegende Funktionsweise von clone() hast du richtig verstanden. Allerdings gibt es einen wichtigen Fehler in deinem ersten Codebeispiel und der explizite Rückgabetyp fehlt noch.
//
// clone() besitzt folgende Signatur:
//
// clone(): Response;
//
// Die Methode arbeitet synchron und gibt unmittelbar ein weiteres Response-Objekt zurück. Es wird kein weiterer HTTP-Request ausgeführt.
//
// Du hattest zunächst folgendes Beispiel angegeben:
//
// const clonedResponse = response.clone();
// const data1: unknown = await response.json();
// const data2: unknown = await response.json();
//
// Das funktioniert nicht, weil du zweimal den Body desselben ursprünglichen Response-Objekts ausliest. Das geklonte Response-Objekt wird in diesem Beispiel überhaupt nicht verwendet.
//
// Richtig wäre:
//
// const response = await fetch(...);
//
// const clonedResponse = response.clone();
// const data1: unknown = await response.json();
// const data2: unknown = await clonedResponse.json();
//
// Oder wenn wir die Daten in zwei verschiedenen Formaten erhalten möchten:
//
// const clonedResponse = response.clone();
// const data: unknown = await response.json();
// const text = await clonedResponse.text();
//
// Dein zweites Beispiel mit JSON und Text war also bereits richtig.
//
// Technisch wird der Datenstrom durch clone() in zwei separat lesbare Datenströme aufgeteilt. Es handelt sich somit nicht zwangsläufig um zwei bereits vollständig gespeicherte Kopien der Antwortdaten.
// Beide Response-Objekte besitzen anschließend ihren eigenen lesbaren Body, der jeweils einmal verbraucht werden kann.


// 16. Warum muss response.clone() aufgerufen werden,
// bevor wir response.json() oder response.text() verwenden?
//
// Antwort: - Weil technisch der Datenstrom bei .clone() aufgeteilt wird, sodass beide Response-Objekte ihren jeweiligen Stream lesen können.
// - Es muss also erst .clone() aufgerufen werden, bevor der Body ausgelesen wird, auch das erste Mal. Wenn wir also zweimal den Body auslesen, kann nicht erst einmal ausgelesen, dann geklont und dann nochmal ausgelesen werden,
// es muss erst geklont und dann zweimal ausgelesen werden

// Antwort: Vollständig richtig. Die Methode clone() teilt den ursprünglichen Datenstrom so auf, dass beide Response-Objekte ihren jeweiligen Body unabhängig voneinander lesen können.
//
// Dafür muss der ursprüngliche Datenstrom noch verwendbar sein. Sobald dieser bereits verwendet wurde oder durch einen Reader gesperrt ist, kann clone() ihn nicht mehr aufteilen.
//
// Folgender Code funktioniert deshalb nicht:
//
// const response = await fetch(url);
// const data: unknown = await response.json();
// const clonedResponse = response.clone();
//
// response.clone() wirft hier synchron einen TypeError, weil der Body bereits verbraucht wurde.
//
// Richtig wäre:
//
// const response = await fetch(url);
// const clonedResponse = response.clone();
// const data: unknown = await response.json();
// const text = await clonedResponse.text();
//
// Das Klonen muss vor dem ersten Auslesen stattfinden. Anschließend können die beiden Datenströme unabhängig voneinander ausgelesen werden.
//
// Wichtig ist außerdem, dass clone() den Speicherverbrauch erhöhen kann, wenn beispielsweise ein Datenstrom schneller gelesen wird als der andere.
// Wenn wir lediglich einmal die JSON-Daten benötigen, ist ein Klonen deshalb nicht notwendig.


// 17. Warum benötigen wir bei response.headers.get()
// und response.clone() kein await, bei response.json()
// und response.text() dagegen schon?
//
// Antwort: - Da .json() und .text() asynchron sind, da die Daten dieser Funktionen, nämlich der Body der HTTP-Requests, nicht direkt verfügbar sind. Deswegen wird ein Promise returned und man kann bzw. muss auf dieses warten
// um die Daten dann zu benutzen
// - .get() und .clone() sind synchrone Funktionen, werden also direkt ausgeführt

// Antwort: Richtig. Eine kleine Präzisierung: Wir lesen hier den Body der HTTP-Response aus, nicht den Body des HTTP-Requests.
//
// response.headers.get() und response.clone() arbeiten synchron und geben unmittelbar ihre tatsächlichen Ergebnisse zurück.
//
// response.headers.get(name) -> string | null
// response.clone()           -> Response
//
// Die Headers stehen bereits zur Verfügung, wenn wir das Response-Objekt erhalten haben. Deshalb kann get() direkt auf die entsprechenden Informationen zugreifen.
// clone() muss den Body ebenfalls nicht vollständig herunterladen oder einlesen, sondern erzeugt ein weiteres Response-Objekt mit einem separat lesbaren Datenstrom.
//
// response.json() und response.text() geben dagegen Promises zurück:
//
// response.json() -> Promise<any>
// response.text() -> Promise<string>
//
// Beide Methoden müssen zunächst den Body vollständig einlesen. Da dieser möglicherweise noch nicht vollständig heruntergeladen wurde, kann diese Operation zusätzliche Zeit benötigen.
//
// Durch await erhalten wir anschließend bei erfolgreicher Erfüllung den tatsächlichen Erfüllungswert des jeweiligen Promises.
//
// Wichtig: Auch wenn der Body bereits vollständig heruntergeladen wurde, geben response.json() und response.text() weiterhin ein Promise zurück.
// Das Rückgabeverhalten der Methoden ändert sich nicht abhängig davon, ob die Daten bereits verfügbar sind.
//
// Wir müssen deshalb weiterhin await oder einen anderen Mechanismus wie .then() verwenden, um an den tatsächlichen Erfüllungswert zu gelangen.


// Gesamtbewertung – Verständnisfragen Konzept 61:
//
// Dein theoretisches Verständnis ist sehr gut. Du hast insbesondere die Konfiguration von HTTP-Requests mit RequestInit, die Verarbeitung von Headers, den Response-Body als ReadableStream und den Unterschied
// zwischen synchronen und asynchronen Methoden richtig verstanden.
//
// Die wichtigsten Korrekturen und Ergänzungen:
//
// 1. RequestInfo ist ein Union Type und nicht selbst ein Objekttyp.
// 2. Accept beschreibt das bevorzugte Antwortformat, Content-Type das tatsächliche Format des übermittelten Bodys.
// 3. response.text() wandelt kein bereits geparstes JavaScript-Objekt in einen String um, sondern liest den Antwortinhalt direkt als Text aus.
// 4. response.json() gibt Promise<any> zurück, response.text() dagegen Promise<string>.
// 5. JSON.parse() ist eine eigenständige synchrone Methode und keine Methode des zurückgegebenen Strings.
// 6. TypeScript erkennt nicht anhand des Response-Typs, ob der Datenstrom bereits verbraucht wurde.
// 7. bodyUsed beschreibt die Verwendung des Datenstroms und nicht, ob der Body bereits vollständig heruntergeladen wurde.
// 8. Bei clone() müssen anschließend tatsächlich zwei unterschiedliche Response-Objekte zum Auslesen verwendet werden.
// 9. Auch bei einem bereits vollständig heruntergeladenen Body geben json() und text() weiterhin Promises zurück.
//
// Insgesamt ist Konzept 61 theoretisch verstanden. Es fehlt noch die praktische Implementierungsaufgabe.