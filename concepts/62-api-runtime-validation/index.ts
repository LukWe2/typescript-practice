type User = {
    id: number;
    name: string;
    email: string;
};

type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
};

const BASE_URL = "https://jsonplaceholder.typicode.com";

const testData: unknown[] = [
    {
        id: 1,
        name: "Anna",
        email: "anna@example.com"
    },
    {
        id: 2,
        name: "Max",
        email: "max@example.com",
        age: 25,
        semester: 3
    },
    {
        id: "3",
        name: "Peter",
        email: "peter@example.com"
    },
    {
        id: 4,
        name: null,
        email: "sandra@example.com"
    },
    {
        id: 5,
        name: "Lisa"
    },
    null,
    "Hello",
    42
];

// 1.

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


for (const user of testData){

    if (isUser(user)){

        console.log(`Users name: ${user.name.toUpperCase()}`);
    } else {

        // Kann hier nicht auf user.id zugreifen weil durch Narrowing das iterierte Data Objekt nicht vom Typ User ist!
        console.log("User ist kein User Objekt!")
    }
}


// 2.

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

// Wir wollen mit Type Guard zur Runtime prüfen welcher Typ für post01, post02 und post03 erschlossen wird, deshalb hier unknown zur Typzeit und nicht Post!
const post01: unknown = {

    id: 1,
    userId: 1,
    title: "My Post 1",
    body: "Image for Post 1"
};

const post02: unknown = {

    id: 2,
    userId: 1,
    title: "My Post 2",
};

const post03: unknown = {

    id: 3,
    userId: "2",
    title: "My Post 3",
    body: "Image for Post 3"
};


console.log(isPost(post01));
console.log(isPost(post02));
console.log(isPost(post03));



// 3.

async function loadUser(id: number): Promise<User> {

    // Einen User über den Endpoint laden.
    const response = await fetch(`${BASE_URL}/users/${id}`);

    // Den HTTP-Status überprüfen und bei einem nicht erfolgreichen Status einen Fehler werfen.
    if (!response.ok){

        throw new Error(`HTTPS-Fehler: ${response.status}`);
    }

    // Den Response-Body als JSON einlesen und die erhaltenen Daten zunächst als unknown behandeln.
    const data: unknown = await response.json();

    // Die Daten mithilfe von isUser() validieren.
    if (!isUser(data)){

        // Bei ungültigen Daten einen Fehler werfen.
        throw new Error("Ungültige User Daten");
    }

    // Die validierten User-Daten zurückgeben.
    return data;
}


// 4.

function assertPost(value: unknown): asserts value is Post {

    if (!isPost(value)){
        
        throw new Error("Ungültige Daten!");
    }
}

async function loadPost(id: number): Promise<Post> {

    const response = await fetch(`${BASE_URL}/posts/${id}`);

    if (!response.ok){

       throw new Error(`HTTPS-Fehler: ${response.status}`); 
    }

    const data: unknown = await response.json();

    assertPost(data);


    return data;
}



// 5.

function isUserArray(value: unknown): value is User[] {

    return (

        Array.isArray(value) && 
        value.every(isUser)
    )
}

const usersValid = [

    {
        id: 1,
        name: "Anna",
        email: "anna@example.com"
    },
    {
        id: 2,
        name: "Max",
        email: "max@example.com",
        age: 25,
        semester: 3
    },
    {
        id: 3,
        name: "Peter",
        email: "peter@example.com"
    },
    {
        id: 4,
        name: "Sandra",
        email: "sandra@example.com"
    }
];

const usersInvalid = [

    {
        id: 1,
        name: "Anna",
        email: "anna@example.com"
    },
    {
        id: 2,
        name: "Max",
        email: "max@example.com",
        age: 25,
        semester: 3
    },
    {
        id: "3",
        name: "Peter",
        email: "peter@example.com"
    },
    {
        id: 4,
    }   
];

// wollen wir auch prüfen mit Type Guard zur Runtime deswegen auch hier unknown vom Typ
const usersEmpty: unknown = [


];

const userValid: User = {

    id: 1,
    name: "Lukas",
    email: "lukas.werner@gmail.com"
};


console.log(isUserArray(usersValid));
console.log(isUserArray(usersInvalid));
console.log(isUserArray(usersEmpty));
console.log(isUserArray(userValid));



// 6.

async function loadUsers(): Promise<User[]> {

    const response = await fetch(`${BASE_URL}/users`);

    if (!response.ok){

       throw new Error(`HTTPS-Fehler: ${response.status}`); 
    }

    const data: unknown = await response.json();

    if (!isUserArray(data)){

        throw new Error("Ungültige User Daten (Array)");
    }


    return data;
}



// 7.

type Validator<T> = (value: unknown) => value is T;

// nur zur Überprüfung ob Funktionen diesen Typen zugeordnet werden können (also ob Funktionen Shape des Valdiator<T> Typ entspricht)

const userValidator: Validator<User> = isUser;

const postValidator: Validator<Post> = isPost;

const userArrayValidator: Validator<User[]> = isUserArray;



// 8.

async function fetchData<T>(url: string, validator: Validator<T>): Promise<T> {

    // Einen GET-Request an die übergebene URL durchführen.
    const response = await fetch(url);

    // Den HTTP-Status überprüfen und bei einem nicht erfolgreichen Status einen Fehler werfen.
    if (!response.ok){

       throw new Error(`HTTPS-Fehler: ${response.status}`); 
    }
    
    // Den Response-Body als JSON einlesen.
    // Die erhaltenen Daten zunächst als unknown behandeln.
    const data: unknown = await response.json();

    // Die übergebene Validierungsfunktion aufrufen.
    if (!validator(data)){

        // Bei ungültigen Daten einen Fehler werfen.
        throw new Error("Ungültige Daten!");
    }

    // Die validierten Daten zurückgeben.
    return data;
}



// 9.

async function testFetchData(): Promise<void> {

    try {

        // await nicht vergessen, ist eine asynchrone Funktion und wir wollen auf die Daten warten!
        const user01 = await fetchData<User>(`${BASE_URL}/users/${1}`, isUser);

        const post01 = await fetchData(`${BASE_URL}/posts/${1}`, isPost);

        const userArray = await fetchData(`${BASE_URL}/users`, isUserArray);


        console.log(user01.name);
        console.log(post01.title);
        console.log(userArray.length);
        console.log(userArray.map((user) => { return user.name }));
        // oder kürzer: console.log(userArray.map(user => user.name));
    
    } catch(error){

        console.log("Fehler in den Requests!");
    }
}



// 10.

async function testConcurrentRequests(): Promise<void> {

    try {

        const [user01, post01] = await Promise.all([

            fetchData(`${BASE_URL}/users/${1}`, isUser),
            fetchData<Post>(`${BASE_URL}/posts/${1}`, isPost)
        ]);


        console.log(user01.name);
        console.log(post01.title);
    
    } catch(error){

        console.log("Error");
    } 
}



// 11.

async function testHttpError(): Promise<void> {

    try {

        await fetchData(
            `${BASE_URL}/users/99999`,
            isUser
        );

    } catch (error) {
        console.error(error);
    }
}


async function testValidationError(): Promise<void> {

    try {

        await fetchData(
            `${BASE_URL}/users/1`,
            isPost
        );

    } catch (error) {
        console.error(error);
    }
}



// 12.

async function main(): Promise<void> {

    const user01 = await loadUser(1);

    const post01 = await loadPost(1);

    const userArray01 = await loadUsers();

    console.log(user01.name);

    console.log(post01.title);

    console.log(userArray01.length);

    console.log("Test Fetch Data:")
    await testFetchData();
    
    console.log("Test Concurrent Data Request:")
    await testConcurrentRequests();
    
    console.log("Test HTTP Error:")
    await testHttpError();
    
    console.log("Test Validation Error:")
    await testValidationError();

}

main().catch(console.error);























































// 1. Warum gibt response.json() nicht automatisch einen Wert
// vom Typ User zurück?
// Was ist der Unterschied zwischen JSON-Parsing und Runtime-Validierung?
//
// Antwort: Weil die Funktion den Datenstrom des Bodys des von fetch() zurückgegebenen Response Objekts einliest, die Bytes als Text dekodiert und den JSON-Inhalt zu einem JavaScript-Wert parst. Sie überprüft aber nicht, ob die enthaltenen Daten unserem definierten
// Typ User entspricht. Das macht das JSON-Parsing einfach nicht und man braucht eine Runtime Validierung. Bei dieser wird sowohl auf Typ-Ebene von TypeScript vorher genarrowed und geprüft ob der von uns definierte Typ richtig verwendet wird und zur Runtime ob die 
// zur Laufzeit von der API zurückgegebenen Daten dem Typ entspricht von dem wir ausgehen und dass dieser den Properties, Variablen usw. entspricht mit denen wir später im Code weiterarbeiten wollen.

// Antwort: Richtig. response.json() liest den Body ein, dekodiert die Bytes und parst den JSON-Inhalt zu einem JavaScript-Wert. Dabei wird lediglich die JSON-Syntax überprüft, nicht die erwartete Datenstruktur.
// Der Typ User existiert ausschließlich auf der Type-Ebene und steht response.json() zur Runtime nicht zur Verfügung.
// Wichtig ist die begriffliche Unterscheidung: Die Runtime-Validierung selbst findet ausschließlich zur Runtime statt. Ein Type Guard verbindet diese Runtime-Validierung mit dem Compile-Time-Narrowing.
// TypeScript überprüft zur Compile Time, ob wir die Daten unter der Annahme des Typs User korrekt verwenden. Zur Runtime überprüft der Funktionsbody des Type Guards, ob die tatsächlichen Daten die erforderliche Struktur besitzen.


// 2. Warum sollten wir externe API-Daten zunächst als unknown
// statt als any behandeln?
// Welche Auswirkungen hat das auf die Type-Ebene?
// Führt unknown selbst eine Runtime-Validierung durch?
//
// Antwort: Weil wenn wir die zurückgegebenen Daten als vom Typ any behandeln TypeScript keine Fehler bei eigentlich falschen Funktionsaufrufen meldet. Wenn wir also eine String Funtion wie .toUpperCase() auf einer name Property aufrufen und vorher const data: any = await response.json();
// (oder nur const data = await response.json();, TypeScript inferiert hier auf any) gemacht haben, dann weiß man nicht einmal ob die Property name existiert oder ob sie tatsächlich einen String enthält, kann aber trotzdem allgemein Funktionen auf die Property aufrufen.
// Deswegen deklariert man das zurückgegebene Datenobjekt als unknown, da TypeScript dann auf Typeebene ohne Narrowing keine Funktionsaufrufe zulässt die nicht passen. Der Code der zum Narrowing führt prüft dann zur Runtime ob die Daten tatsächlich enthalten sind und von einem
// bestimmten Typ sind (macht sozusagen zwei Checks die etwas anderes sicherstellen, auf Typebene damit allgemein Typen richtig verwendet werden WENN die Daten unserem Typ entsprechen und zur Runtime dass sie dann tatsächlich auch diese Form haben).
// unknown führt selbst keine Runtime-Validierung durch. Es meldet aber im Gegensatz zu any auf Typebene Fehler ohne Narrowing, da TypeScript nicht weiß, welche Struktur der Wert besitzt. Man muss zunächst weitere Typinformationen bereitstellen, beispielsweise durch einen Type Guard

// Antwort: Richtig und vollständig. any deaktiviert weitgehend die statische Typprüfung für Operationen mit diesem Wert. unknown erlaubt dagegen zunächst weder den direkten Zugriff auf Properties noch darauf aufbauende Methodenaufrufe.
// Durch unknown zwingt uns TypeScript dazu, zunächst weitere Typinformationen bereitzustellen.
// Wichtig: Diese Typinformationen könnten auch durch eine Type Assertion bereitgestellt werden. Diese würde jedoch keine Runtime-Validierung durchführen.
// Deshalb verwenden wir bei externen API-Daten einen korrekt implementierten Type Guard, der sowohl das Narrowing ermöglicht als auch die tatsächlichen Daten überprüft.
// unknown selbst verändert den erhaltenen JavaScript-Wert nicht und führt keine Runtime-Prüfung durch.


// 3. Warum sind die folgenden beiden Varianten nicht ausreichend,
// um externe API-Daten typsicher zu validieren?
/*
const data = await response.json() as User;

const data: User = await response.json();
*/
// Warum garantiert auch der Rückgabetyp Promise<User> einer
// asynchronen Funktion keine Runtime-Validierung?
//
// Antwort: Bei der ersten Version handelt es sich mit as User um eine Type Assertion. Damit besitzt data auf der Type-Ebene den Typ User, TypeScript erlaubt also das verwenden von den Properties und Funktionen für deren Typen: console.log(data.name.toUpperCase());
// Aber die Typebene verschwindet nach der Compilezeit und wir prüfen zur Runtime dann nicht, ob die zurückgegebenen Daten der API wirklich die von uns durch den Typ vorgegebenen Properties und bestimmte Typen enthält. Man teilt mit einer Type Assertion TypeScript lediglich mit, dass es den Wert als User behandeln soll
// Die Type Assertion verändert den tatsächlichen Wert nicht, erzeugt kein neues Objekt, überprüft keine Properties und existiert eben zur Runtime nicht mehr.
// Dasselbe Problem besteht bei einer direkten Typannotation wie im zweiten Beispiel. Da .json() einen Wert vom Typ any liefert, erlaubt TypeScript diese Zuweisung, ohne die tatsächliche Datenstruktur zu prüfen.
// Ein konkreter Rückgabetyp bedeutet ebenfalls nicht automatisch, dass eine Runtime-Validierung stattgefunden hat. Man muss hier zwischen Typebene und Runtime unterscheiden, durch diese drei Varianten sagt man TypeScript nur dass der Wert, der wenn an das Programm startet
// von der API zurückgegeben wird, als vom Typ User behandelt werden soll. Wir prüfen aber nicht zur Typzeit, ob wir die Typen auch richtig verwenden. Auf der nächsten Ebene, der Runtime, prüfen wir ohne Type Guard außerdem eben nicht, ob die zurückgegeben Daten tatsächlich
// von der Form sind wie man zur Typebene den Typen definiert und geprüft hat. 

// Antwort: Größtenteils richtig. Eine wichtige Korrektur betrifft den Satz, dass wir zur Typzeit nicht überprüfen, ob wir die Typen richtig verwenden.
// TypeScript überprüft nach einer Type Assertion oder einer Typannotation weiterhin, ob wir die Daten entsprechend dem Typ User korrekt verwenden.
// Beispielsweise würde data.name.toFixed(2) weiterhin einen TypeScript-Fehler verursachen, wenn name als string definiert ist.
// Das Problem besteht darin, dass TypeScript nicht überprüft, ob die tatsächlichen API-Daten überhaupt dem angenommenen Typ User entsprechen.
// Wir haben also weiterhin eine statische Typprüfung, aber diese basiert auf einer nicht zur Runtime überprüften Annahme.
// Auch Promise<User> ist lediglich eine statische Beschreibung des erwarteten erfüllten Wertes. TypeScript überprüft die typseitige Kompatibilität der zurückgegebenen Werte, führt aber keine Runtime-Validierung durch.
// Alle drei Varianten sind deshalb ohne zusätzliche Validierungslogik nicht ausreichend, um die tatsächliche Struktur externer Daten sicherzustellen.


// 4. Was ist das Ziel eines Type Guards bei einer REST-API-Anbindung?
// Was wird auf der Type-Ebene überprüft und was wird zur Runtime
// tatsächlich überprüft?
// Welche Rolle spielen dabei der Type Predicate und der Funktionsbody?
//
// Antwort: Das Ziel ist, auf Typebene zu überprüfen ob vor der Laufzeit und BEVOR man die Daten bekommt diese überhaupt richtig verwendet wird, FALLS sie der Form entspricht, die wir als Typ für diese Daten festgelegt haben. Also ob benutzte Funktionen
// z.B. nach dem Narrowing auf den definierten Typ passen oder nicht, ob man bestimmte Operationen machen darf etc. Zur Runtime wird dann tatsächlich geprüft, ob die zurückgegebene Daten von der API die Properties besitzen und ob deren Typen zu dem passen, was wir
// auf Typebene festgelegt haben. Man prüft also vor der Ausführung durch das automatische Narrowing von TypeScript ob alles so verwendet wird wie es darf WENN die Daten unserem Typen entsprechen und während der Ausfürhung prüft man mit dem Type Guard ob die Daten
// dann tatsächlich dieser Form entsprechen.
// Ein Type Predicate wie "value is User" sagt TypeScript: Wenn diese Funktion true zurückgibt, darf TypeScript value danach als User behandeln. Der Funktionsbody wird einmal auf Typebene von TypeScript durchlaufen sozusagen ohne den Code auszuführen, nur Typprüfung und 
// ob Operationen funktionieren, zur Runtime wird dieser dann mit den tatsächlich zurückgegebenen Daten durchlaufen. 

// Antwort: Richtig. Der Type Guard verbindet die statische Type-Ebene mit der dynamischen Runtime-Ebene.
// Compile Time: TypeScript analysiert den Code und verwendet den Type Predicate value is User, um das übergebene Argument in dem Kontrollflusspfad, in dem der Type Guard true zurückgibt, auf User zu narrowen. Anschließend überprüft TypeScript die korrekte Verwendung dieses Typs.
// Runtime: Der tatsächliche Funktionsbody wird mit den tatsächlich erhaltenen API-Daten ausgeführt und überprüft deren Properties und Datentypen.
// Wichtig ist, dass TypeScript zwar den Funktionsbody typseitig überprüft, aber bei einem expliziten Type Predicate nicht garantiert, dass dessen Implementierung tatsächlich alle Anforderungen des angegebenen Typs überprüft.
// TypeScript vertraut darauf, dass wir den Type Guard korrekt implementiert haben. Ein fehlerhaft implementierter Type Guard kann deshalb trotz erfolgreicher Kompilierung zu Runtime-Fehlern führen.


// 5. Erkläre folgenden Type Guard Schritt für Schritt.
/*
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
    );
}
*/
// Warum ist die Reihenfolge der Bedingungen wichtig?
// Wo findet bereits innerhalb des Type Guards Narrowing statt?
// Welche Rolle spielt Short-Circuit Evaluation?
//
// Antwort: Die Reihenfolge ist wichtig, weil als allererstes geprüft wird ob es sich überhaupt ob ein Objekt handelt. Wenn dieser erste Check schon fehlschlägt, dann muss man auf die Properties und Typen dieser nicht mehr checken, da sie potentiell nicht da sind.
// Auch wenn der angegebene Typ null ist muss man keine weiteren Checks machen. Durch Short-Circuit Evaluation wird die gesamte Bedingung verworfen bzw. ist false, wenn eine Bedingung falsch ist, dann werden die nachfolgenden Bedingungen nicht mehr ausgeführt.
// Narrowing findet hier nach jeder Bedingung theoretisch statt.

// Antwort: Richtig. Hier sollte das schrittweise Narrowing noch etwas genauer erklärt werden.
// 1. typeof value === "object": TypeScript narrowt value von unknown auf object | null.
// 2. value !== null: null wird ausgeschlossen. TypeScript weiß jetzt, dass value ein Objekt ist. Diese Prüfung ist notwendig, weil typeof null ebenfalls "object" ergibt.
// 3. "id" in value: Es wird überprüft, ob die Property id vorhanden ist. TypeScript weiß anschließend, dass auf value.id zugegriffen werden darf. Der Typ dieser Property ist zunächst unknown.
// 4. typeof value.id === "number": Der Typ der Property id wird auf number genarrowed.
// 5. Dasselbe Verfahren wird anschließend für name und email durchgeführt, deren Werte jeweils strings sein müssen.
// Durch Short-Circuit Evaluation werden die Bedingungen von links nach rechts ausgewertet. Sobald eine Bedingung false ergibt, werden alle nachfolgenden Bedingungen übersprungen.
// Dadurch vermeiden wir beispielsweise, den in-Operator auf null oder primitive Werte anzuwenden, was einen Runtime-Fehler verursachen könnte.
// Wenn alle Bedingungen erfüllt sind, gibt die Funktion true zurück. Außerhalb der Funktion ermöglicht der Type Predicate value is User anschließend das Narrowing des übergebenen Arguments auf User.


// 6. Was passiert auf der Type-Ebene und zur Runtime,
// wenn die erhaltenen API-Daten alle erforderlichen Properties
// eines Typs besitzen, aber zusätzlich weitere Properties enthalten?
//
// Bestehen die Daten den Type Guard trotzdem?
// Werden die zusätzlichen Properties durch das Narrowing entfernt?
// Können wir anschließend direkt auf diese zusätzlichen Properties zugreifen?
// Welche Rolle spielt dabei Structural Typing?
//
// Antwort: Ja die Daten bestehen den Type Guard dann trotzdem. Die zusätzlichen Properties werden nicht entfernt, sie sind zur Runtime kein Problem, weil wir diese nicht überprüfen oder ausschließen.
// Obwohl die zusätzlcihen Properties zur Runtime tatsächlich vorhanden sind, kennt TypeScript diese Properties nach dem Narrowing zur Typzeit nicht, weil sie nicht im Typ User definiert sind. Durch das Narrowing werden die zusätzlichen Properties nicht entfernt. Lediglich die Typinformationen werden eingegrenzt.

// Antwort: Richtig. Das entspricht dem Structural Typing von TypeScript.
// Ein Wert muss grundsätzlich die erforderliche Struktur eines Typs erfüllen, um mit diesem Typ strukturell kompatibel zu sein. Zusätzliche Properties sind dabei grundsätzlich erlaubt.
// Unser Type Guard überprüft ebenfalls nur diese erforderliche Mindeststruktur, da wir keine Bedingungen implementiert haben, die zusätzliche Properties ausschließen.
// Zur Runtime bleiben sämtliche zusätzlichen Properties im ursprünglichen JavaScript-Objekt erhalten.
// Auf der Type-Ebene kennt TypeScript nach dem Narrowing von unknown auf User lediglich die im Typ User beschriebenen Properties.
// Deshalb können wir auf zusätzliche Properties nicht ohne weitere Typinformationen oder weiteres Narrowing direkt zugreifen.
// Ein Type Guard verändert das Objekt nicht und erzeugt auch kein neues Objekt. Er überprüft lediglich dessen Struktur und liefert einen Boolean zurück.


// 7. Welchen Typ besitzt data vor und nach der if-Bedingung?
/*
const data: unknown = await response.json();

if (!isUser(data)) {
    throw new Error("Ungültige User-Daten");
}

return data;
*/
// Warum funktioniert das Narrowing auch ohne else-Block?
// Welche Rolle spielt Control Flow Analysis?
//
// Antwort: data besitzt vor der if-Bedingung den Typ unknown, danach User falls der Type Guard bestanden wird. Wenn nicht wird ein Fehler geworfen.

// Antwort: Richtig, allerdings fehlt noch die Erklärung der Control Flow Analysis.
// Vor der if-Bedingung besitzt data den Typ unknown.
// Falls isUser(data) false zurückgibt, ergibt !isUser(data) true und der if-Block wird ausgeführt. Durch throw wird dieser Kontrollflusspfad beendet.
// Falls isUser(data) true zurückgibt, wird der if-Block übersprungen und die Funktion erreicht return data.
// TypeScript erkennt durch Control Flow Analysis bereits zur Compile Time, dass return data ausschließlich dann erreicht werden kann, wenn isUser(data) true zurückgegeben hat.
// Deshalb wird data nach dem if-Block automatisch auf User genarrowed, obwohl kein expliziter else-Block vorhanden ist.
// Control Flow Analysis bedeutet hier also, dass TypeScript die möglichen Kontrollflusspfade des Programms analysiert und daraus ableitet, welche Typinformationen an bestimmten Stellen gelten.


// 8. Warum bedeutet ein erfolgreicher HTTP-Status wie 200 OK
// nicht automatisch, dass wir gültige API-Daten erhalten haben?
//
// Erkläre den Unterschied zwischen:
// - Überprüfung des HTTP-Statuscodes
// - Überprüfung der JSON-Syntax beim Parsing
// - Überprüfung der erwarteten Shape durch einen Type Guard
//
// Antwort: Ein erfolgreicher HTTP-Status bedeutet nicht automatisch, dass die zurückgegebenen Daten der erwarteten Shape unseres TypeScript-Typs entsprechen. Muss allgemein drei unterschiedliche Prüfungen voneinander unterscheiden.
// 1. HTTP-Status überprüfen: Hier prüfen wir lediglich, ob der HTTP-Statuscode im Erfolgsbereich von 200 bis 299 liegt, aber nicht den Inhalt des Bodys der Response des Response Objekts)
// 2. JSON-Parsing: Hier wird der Body vollständig eingelesen und der JSON-Inhalt zu einem JavaScript-Wert geparst. Dabei wird überprüft, ob der Inhalt syntaktisch gültiges JSON ist, aber noch nicht, ob er unserer erwarteten Datenstruktur entspricht.
// 3. Runtime-Validierung: Erst hier überprüfen wir zur Runtime, ob die tatsächlich erhaltenen Daten die erforderliche Shape unseres Typs User besitzen.
// Also: Ein erfolgreicher HTTP-Status garantiert keine gültige JSON-Syntax, und eine gültige JSON-Syntax garantiert wiederum nicht, dass die Daten der erwarteten Shape unseres TypeScript-Typs entsprechen

// Antwort: Vollständig richtig.
// Die drei Prüfungen sind voneinander unabhängig und überprüfen unterschiedliche Aspekte der erhaltenen HTTP-Response.
// Beispielsweise kann ein Server mit 200 OK und folgendem syntaktisch gültigen JSON antworten:
// { "id": "1", "name": null }
// response.ok wäre true und response.json() würde erfolgreich erfüllt werden.
// Unser Type Guard würde die erhaltenen Daten jedoch ablehnen, weil id keinen number-Wert und name keinen string-Wert enthält und möglicherweise weitere erforderliche Properties fehlen.
// Deshalb ersetzt keine der drei Prüfungen die jeweils anderen.


// 9. Welche vier möglichen Fehlerquellen gibt es in folgender
// asynchroner Funktion?
/*
async function loadUser(id: number): Promise<User> {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP-Fehler: ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!isUser(data)) {
        throw new Error("Ungültige User-Daten");
    }

    return data;
}
*/
// Erkläre für jede der vier Fehlerquellen:
// - Warum tritt der Fehler auf?
// - Welches Promise wird fulfilled bzw. rejected?
// - Wird durch await automatisch ein Fehler geworfen
//   oder müssen wir ihn manuell mit throw werfen?
// - Was passiert mit dem eigenen Promise von loadUser()?
//
// Antwort: 
// 1. const response = await fetch(url); -> Netzwerkfehler: fetch() startet die HTTP-Anfrage und gibt ein Promise<Response> zurück (entweder nachdem fetch() komplett durchgelaufen ist oder wenn innerhalb von fetch() nochmal await aufgerufen wird und eine andere asynchrone Funktion),
// HTTP-Anfrage schlägt auf Netzwerkebene fehl, das Promise von fetch() wird rejected, da wir innerhalb von loadUser() await vor fetch() haben, wird an dieser Stelle innerhalb von loadUser() ein Fehler geworfen, da innerhalb von loadUser() keinen try/catch-Block haben, wird das eigene Promise von loadUser() ebenfalls rejected
// Die nachfolgenden Anweisungen innerhalb von loadUser() werden nicht mehr ausgeführt, hier muss man nicht selbst throw new Error() schreiben.
// 2. if (!response.ok) { throw new Error(`HTTP-Fehler: ${response.status}`); } -> HTTP-Fehler: Angenommen, der Server ist erreichbar, antwortet aber mit 404 Not Found, dann: Das Promise von fetch() wird trotzdem fulfilled (es wird ein Promise<Response> zurückgegeben),
// durch await erhalten wir ein reguläres Response-Objekt (wareten auf das Promise und lösen es also mit await auf), response.ok besitzt den Wert false, werfen selbst einen Fehler durch throw new Error(), da dieser Fehler innerhalb von loadUser() nicht aufgefangen wird, wird das eigene Promise von loadUser() rejected
// Hier müssen wir den Fehler selbst werfen, da fetch() bei einer regulären HTTP-Fehlerantwort nicht automatisch rejected wird, gilt auch für 400, 403 oder 500.
// 3. const data: unknown = await response.json(); -> JSON-Parsing-Fehler: Angenommen, der Server antwortet mit 200 OK, liefert aber folgenden Body: {"id": 1, "name": }
// Dieser Inhalt entspricht nicht der gültigen JSON-Syntax, dann passiert: Das Promise von fetch() wird fulfilled, response.ok ist ebenfalls true, response.json() versucht, den Body einzulesen und dessen JSON-Inhalt zu parsen, Parsen schlägt fehl, Promise von response.json() wird rejected
// da wir dieses Promise awaiten wird innerhalb von loadUser() ein Fehler geworfen, da wir diesen Fehler nicht lokal auffangen, wird das eigene Promise von loadUser() rejected.
// Auch hier müssen wir nicht selbst throw new Error() schreiben
// 4. if (!isUser(data)) { throw new Error("Ungültige User-Daten"); } -> Validierungsfehler: Angenommen, der Server antwortet mit 200 OK und liefert syntaktisch gültiges JSON: { "id": "1", "name": null}
// Das Promise von fetch() wird fulfilled, response.ok ist true, das Promise von response.json() wird ebenfalls fulfilled, erhalten den geparsten JavaScript-Wert, der Type Guard überprüft die tatsächlichen Daten und gibt false zurück, wir werfen selbst einen Fehler durch throw new Error(),
// da dieser Fehler innerhalb von loadUser() nicht aufgefangen wird, wird das eigene Promise von loadUser() rejected.
// Hier müssen wir wieder selbst einen Fehler werfen. Ein Type Guard gibt zunächst lediglich einen Boolean zurück. Ein Rückgabewert von false ist noch kein geworfener Fehler

// Antwort: Die vier Fehlerquellen und die jeweiligen Promise-Zustände hast du richtig verstanden. Es gibt allerdings zwei wichtige Präzisierungen bezüglich fetch() und await.
//
// Erstens: Wir wissen nicht, ob fetch() intern überhaupt mit async und await implementiert ist. fetch() ist eine bereitgestellte Runtime-API, die ein Promise<Response> zurückgibt.
// fetch() muss nicht auf den vollständigen Abschluss der HTTP-Anfrage warten und auch nicht intern eine andere asynchrone Funktion awaiten, um ein noch ausstehendes Promise zurückgeben zu können.
// Das Promise wird normalerweise erfüllt, sobald die Response mit ihrem Status und ihren Headers verfügbar ist. Der Body muss zu diesem Zeitpunkt noch nicht vollständig angekommen sein.
//
// Zweitens: await selbst erfüllt oder rejected das Promise nicht. await wartet auf dessen Ergebnis. Wird das Promise fulfilled, liefert await den enthaltenen Wert. Wird es rejected, wird der Rejection-Grund an der entsprechenden await-Stelle als Fehler geworfen.
//
// Zusammenfassung der vier Fehlerquellen:
//
// 1. Netzwerkfehler bei fetch():
// Promise von fetch(): rejected.
// Promise von response.json(): nicht erzeugt, da die Methode nicht mehr aufgerufen wird.
// Fehler entsteht innerhalb von loadUser() automatisch durch await.
// Promise von loadUser(): rejected.
//
// 2. HTTP-Fehler:
// Promise von fetch(): fulfilled.
// Promise von response.json(): nicht erzeugt, da die Methode nicht mehr aufgerufen wird.
// Fehler wird innerhalb von loadUser() manuell durch throw new Error() geworfen.
// Promise von loadUser(): rejected.
//
// 3. JSON-Parsing-Fehler:
// Promise von fetch(): fulfilled.
// Promise von response.json(): rejected.
// Fehler entsteht innerhalb von loadUser() automatisch durch await.
// Promise von loadUser(): rejected.
// Ergänzung: response.json() kann ebenfalls rejected werden, wenn bereits das Einlesen des Bodys fehlschlägt.
//
// 4. Validierungsfehler:
// Promise von fetch(): fulfilled.
// Promise von response.json(): fulfilled.
// Type Guard gibt false zurück.
// Fehler wird innerhalb von loadUser() manuell durch throw new Error() geworfen.
// Promise von loadUser(): rejected.
//
// Entscheidend: Alle vier Fehler führen in unserer Implementierung dazu, dass das eigene Promise von loadUser() rejected wird, weil die Fehler innerhalb von loadUser() nicht behandelt werden.
// Dabei spielt es keine Rolle, ob der Fehler durch await aufgrund einer Promise-Rejection oder durch ein manuelles throw entstanden ist.


// 10. Wie funktioniert die Fehlerpropagation zwischen loadUser()
// und main(), wenn ein Fehler innerhalb von loadUser()
// nicht lokal aufgefangen wird?
/*
async function main(): Promise<void> {
    try {
        const user = await loadUser(1);
        console.log(user);
    } catch (error) {
        console.error(error);
    }
}

main().catch(console.error);
*/
// Warum können alle vier Fehlerarten durch denselben
// catch-Block aufgefangen werden?
// Was passiert mit dem Promise von main(), wenn der Fehler
// dort nur ausgegeben oder erneut geworfen wird?
// Warum kann ein bereits erfülltes Promise von fetch()
// nicht nachträglich rejected werden?
//
// Antwort: Wenn ein Fehler nicht lokal gefangen wird, wird er an die aufrufende Funktion propagiert. Da alle vier Fehler in loadUser() aufkommen, werden sie auch alle nach main() propagiert und da aufgefangen mit dem try/catch darin, da main() loadUser() aufruft.
// Wenn der Fehler in main() nur ausgegeben wird, kann main() anschließend normal beendet werden, das Promise von main() wird mit undefined erfüllt. Wenn man den Fehler erneut wirft, wird auch das Promise von main() rejected.
// Dann würde der Fehler auf der Top-Level-Ebene durch main().catch(console.error); aufgefangen werden.

// Antwort: Richtig, allerdings ist es besonders wichtig, bei asynchronischen Funktionen den Mechanismus der Fehlerpropagation genauer zu beschreiben.
// Der Fehler wird nicht allein deshalb innerhalb von main() geworfen, weil main() die Funktion loadUser() aufruft.
// Stattdessen führt der unbehandelte Fehler innerhalb von loadUser() zunächst dazu, dass das eigene Promise von loadUser() rejected wird.
// Weil main() dieses Promise mit await loadUser(1) awaited, wird der Rejection-Grund innerhalb von main() als Fehler geworfen.
// Da sich dieses await innerhalb eines try-Blocks befindet, kann der zugehörige catch-Block den Fehler auffangen.
// Alle vier Fehlerarten können durch denselben catch-Block behandelt werden, weil sie unabhängig von ihrer Entstehung zur Rejection des Promises von loadUser() führen.
//
// Wird der Fehler in main() lediglich ausgegeben und main() anschließend normal beendet, wird das Promise von main() mit undefined erfüllt.
// Wird der Fehler erneut geworfen und nicht weiter innerhalb von main() aufgefangen, wird auch das Promise von main() rejected.
// Diese Rejection wird dann durch den mit main().catch(console.error) registrierten Rejection-Handler behandelt.
//
// Zur letzten Teilfrage: Ein Promise kann zunächst pending sein und anschließend entweder fulfilled oder rejected werden.
// Sobald ein Promise fulfilled oder rejected ist, ist es settled und sein Zustand kann nicht mehr geändert werden.
// Ein später auftretender HTTP- oder Validierungsfehler innerhalb von loadUser() kann deshalb das bereits erfüllte Promise von fetch() nicht nachträglich rejecten.
// Stattdessen wird ausschließlich das noch ausstehende eigene Promise von loadUser() aufgrund des unbehandelten Fehlers rejected.


// 11. Wie funktioniert folgende Assertion Function?
/*
function assertUser(value: unknown): asserts value is User {
    if (!isUser(value)) {
        throw new Error("Ungültige User-Daten");
    }
}
*/
// Was passiert auf der Type-Ebene und zur Runtime?
// Was ist der Unterschied zu einem normalen Type Guard
// hinsichtlich Rückgabewert, Fehlerbehandlung und Narrowing?
//
// Antwort: Können den bestehenden Type Guard innerhalb einer Assertion Function wiederverwenden, entscheidende Unterschied in der Signatur ist das "asserts value is User".
// Damit sagt man TypeScript, dass es das übergebene Argument nach der normalen Rückkehr der Funktion als User behandeln darf.
// Der Vorteil ist, dass die Assertion Function sowohl die eigentliche Prüfung als auch das Werfen des Fehlers übernimmt und man deshalb außerhalb der Assertion Function keinen zusätzlichen if-Block mehr benötigt.

// Antwort: Richtig. Ergänzend sollten die Unterschiede hinsichtlich Rückgabewert und Narrowing noch ausdrücklich genannt werden.
//
// Normaler Type Guard:
// Signatur: function isUser(value: unknown): value is User
// Zur Runtime gibt die Funktion einen Boolean zurück.
// Der Aufrufer entscheidet anhand dieses Booleans selbst, wie er mit gültigen oder ungültigen Daten umgehen möchte.
// Auf der Type-Ebene wird das Argument in dem Kontrollflusspfad, in dem die Funktion true zurückgegeben hat, auf User genarrowed.
//
// Assertion Function:
// Signatur: function assertUser(value: unknown): asserts value is User
// Zur Runtime gibt diese Funktion bei gültigen Daten keinen expliziten Wert zurück, der tatsächliche Rückgabewert ist also undefined.
// Bei ungültigen Daten wirft sie selbst einen Error.
// Auf der Type-Ebene weiß TypeScript aufgrund der Assertion-Signatur, dass das übergebene Argument nach einer normalen Rückkehr der Funktion als User behandelt werden darf.
//
// Beispiel:
// const data: unknown = await response.json();
// assertUser(data);
// return data; // data: User
//
// Wir benötigen keinen zusätzlichen if-Block beim Aufrufer, weil die Assertion Function den Fehler selbst wirft.
// Auch hier vertraut TypeScript darauf, dass die Assertion Function korrekt implementiert ist.


// 12. Wie funktioniert folgender Type Guard zur Validierung
// eines Arrays von User-Objekten?
/*
function isUserArray(value: unknown): value is User[] {
    return (
        Array.isArray(value) &&
        value.every(isUser)
    );
}
*/
// Was überprüfen Array.isArray() und .every() jeweils?
// Was passiert bei einem ungültigen Element?
// Was passiert bei einem leeren Array?
//
// Antwort: Array.isArray() prüft ob es überhaupt ein Array ist, wenn das Ergebnis false ist, wird der zweite Teil aufgrund der Short-Circuit Evaluation nicht mehr ausgeführt.
// .every() ruft den Type Guard für jedes Arrayelement auf, bis ein Element die Prüfung nicht besteht oder alle Elemente erfolgreich überprüft wurden.
// Bei einem leeren Array gibt .every() ebenfalls true zurück. Das ist hier korrekt, denn auch ein leeres Array kann ein gültiges User[] sein

// Antwort: Vollständig richtig.
// Array.isArray() überprüft zur Runtime, ob der übergebene Wert tatsächlich ein Array ist. Gleichzeitig ermöglicht diese Prüfung auf der Type-Ebene das Narrowing von unknown auf einen Array-Typ, wodurch der Aufruf von .every() möglich wird.
// .every(isUser) verwendet unseren bestehenden Type Guard als Callback-Funktion und überprüft damit jedes vorhandene Element des Arrays.
// Sobald ein Element ungültig ist, gibt .every() false zurück und beendet die weitere Überprüfung.
// Bei einem leeren Array gibt .every() true zurück, weil kein Element existiert, das die Bedingung verletzt.
// Wenn wir zusätzlich mindestens einen User voraussetzen würden, müssten wir eine weitere Bedingung wie value.length > 0 hinzufügen.
// Durch den Type Predicate value is User[] kann TypeScript das übergebene Argument nach erfolgreicher Prüfung auf User[] narrowen.


// 13. Warum ist folgende generische API-Funktion nicht
// ausreichend, um externe Daten zur Runtime zu validieren?
/*
async function fetchData<T>(url: string): Promise<T> {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP-Fehler: ${response.status}`);
    }

    return await response.json() as T;
}
*/
// Warum kann der generische Typparameter T nicht selbst
// zur Runtime zur Validierung verwendet werden?
// Was unterscheidet einen Generic von einer tatsächlichen
// Validierungsfunktion zur Runtime?
//
// Antwort: Hier ist das gleiche Problem wie bei as User also einer Type Assertion. Generics existieren ausschließlich auf der Type-Ebene. TypeScript weiß zur Compile Time, dass T durch User ersetzt wird.
// Zur Runtime existiert dieser Generic aber nicht mehr, man kann deshalb nicht schreiben: if (typeof data === T) { ... }. Das funktioniert zur Runtime nicht, weil T kein JavaScript-Runtime-Wert ist.
// Ein Generic allein kann externe Daten also nicht validieren. Auch ein generischer Rückgabetyp Promise<T> garantiert keine tatsächliche Übereinstimmung mit dem erwarteten Typ.
// Was wir allerdings machen können, ist, unserer generischen Funktion zusätzlich eine Validierungsfunktion zu übergeben. Definieren also einen generischen Type-Guard-Funktionstyp: type Validator<T> = (value: unknown) => value is T;
// Er beschreibt eine Funktion, die einen Wert vom Typ unknown entgegennimmt und einen Type Predicate besitzt, Generic T beschreibt den Typ, auf den bei einer erfolgreichen Prüfung genarrowed werden soll.
// Wenn wir beispielsweise User für T einsetzen: type UserValidator = Validator<User>;, entsteht sinngemäß: type UserValidator = (value: unknown) => value is User;
// Und genau diesem Funktionstyp entspricht unser bisheriger Type Guard: function isUser(value: unknown): value is User { //Runtime-Prüfungen }
// Der Head der generischen Type Guard Funktion sieht dann so aus: async function fetchData<T>( url: string, validator: Validator<T> ): Promise<T> { ... }
// Das ist jetzt eine generische API-Funktion, die tatsächlich eine Runtime-Validierung durchführt, sofern der übergebene Validator korrekt implementiert ist, sie kennt die konkrete Datenstruktur nicht selbst, 
// stattdessen bekommt sie über ihren zweiten Parameter eine Funktion übergeben, die diese Struktur überprüfen kann.
// Wollten jetzt also eine generische Variante externe Daten zu prüfen. Es reicht dabei nicht, zu versuchen mit einem generischen Typen alleine die zur Runtime zurückgegebenen Daten zu validieren 
// (was nicht geht weil Typen nur zur Compile Zeit existieren, die Daten von der API aber zur Runtime erst kommen), genauso wie ohne generischen Typ und einen festen Typ wir auch einen Type Guard brauchen.
// Den Type Guard müssen wir dann aber generisch implementieren und geben ihn dann direkt mit der fetch()-Funktion mit, damit dieser direkt den gleichen Typen T annehmen kann wie den Typ von Daten den wir erwarten und bei fetchData<T>() angeben.
// Wichtig ist hier dass wir den Type Guard direkt mit der fetch() Methode mitgeben, anders als bei der nicht-generischen Varianten, bei denen wir den Type Guard außerhalb definieren und nicht mitgeben (jetzt auch außerhalb definieren aber mitgeben).
// Wir müssen die Type Guards für die verschiedenen Typen aber trotzdem noch einzeln definieren mit deren Properties und Typen, gibt keinen generischen Type Guard sondern nur generische fetch() Funktion

// Antwort: Größtenteils richtig und sehr ausführlich erklärt. Einige begriffliche Präzisierungen sind aber wichtig.
//
// 1. Wir machen nicht die bereitgestellte fetch()-Funktion generisch, sondern implementieren unsere eigene generische API-Funktion fetchData(), die intern fetch() verwendet.
//
// 2. Wir implementieren bei diesem Ansatz nicht die einzelnen Type Guards generisch. isUser(), isPost() usw. bleiben konkrete, separat implementierte Type Guards für die jeweiligen Datentypen.
// Was generisch ist, ist der Funktionstyp Validator<T>, der die erforderliche Signatur der übergebenen Type Guards beschreibt.
//
// 3. Validator<T> ist lediglich eine Typdefinition und keine tatsächlich ausführbare Funktion. Diese Typdefinition existiert zur Runtime nicht mehr.
// Die übergebenen konkreten Type Guards hingegen sind echte JavaScript-Funktionen, deren Funktionsbody zur Runtime weiterhin existiert und ausgeführt werden kann.
//
// 4. fetchData<T>() ist selbst kein Type Guard, sondern eine generische asynchrone API-Funktion, die einen Type Guard als Argument entgegennimmt und diesen zur Runtime aufruft.
//
// 5. T existiert ausschließlich auf der Type-Ebene. Der Ausdruck typeof data === T wäre bereits zur Compile Time ungültig, weil T als Typparameter nicht als JavaScript-Wert verwendet werden kann.
// Eine Type Assertion wie as T führt ebenfalls keine Runtime-Validierung durch.
//
// Das Ziel ist es, die gemeinsame API-Logik nur einmal implementieren zu müssen und die datentypspezifische Validierungslogik flexibel als Callback-Funktion zu übergeben.
// Die konkreten Type Guards bleiben bei diesem Ansatz erforderlich.


// 14. Erkläre den folgenden generischen Funktionstyp
// und die generische API-Funktion vollständig.
/*
type Validator<T> = (value: unknown) => value is T;

async function fetchData<T>(
    url: string,
    validator: Validator<T>
): Promise<T> {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP-Fehler: ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!validator(data)) {
        throw new Error("Ungültige API-Daten");
    }

    return data;
}
*/
// Welche Aufgabe haben T, Validator<T> und validator?
// Was passiert auf der Type-Ebene und zur Runtime?
// Warum müssen wir weiterhin die konkreten Type Guards
// isUser(), isPost() usw. implementieren?
// Was ist der eigentliche Vorteil der generischen API-Funktion?
//
// Antwort: Siehe Fragen davor

// Antwort: Deine vorherige Antwort deckt bereits einen großen Teil dieser Frage ab. Hier noch einmal die vollständige Erklärung der einzelnen Bestandteile und des Ablaufs.
//
// T: Der generische Typparameter beschreibt den erwarteten Datentyp. Er verbindet den Typ, auf den durch die Validierungsfunktion genarrowed wird, mit dem Rückgabetyp Promise<T> der generischen API-Funktion.
//
// Validator<T>: Ein generischer Funktionstyp, der eine Funktion beschreibt, die einen Wert vom Typ unknown entgegennimmt und einen Type Predicate value is T besitzt.
// Validator<User> entspricht beispielsweise dem Funktionstyp (value: unknown) => value is User.
//
// validator: Ein tatsächlicher Funktionsparameter von fetchData(). Dieser enthält zur Runtime die übergebene konkrete Type-Guard-Funktion, beispielsweise isUser oder isPost.
//
// Ablauf:
//
// 1. fetchData() wird mit einer URL und einem konkreten Type Guard aufgerufen.
// 2. Auf der Type-Ebene wird T entweder explizit angegeben oder anhand des Type Predicates des übergebenen Type Guards inferiert.
// 3. Zur Runtime wird durch fetch(url) ein GET-Request gestartet und auf das Response-Objekt gewartet.
// 4. Über response.ok wird der HTTP-Status überprüft. Bei einem nicht erfolgreichen HTTP-Status wird ein Error geworfen.
// 5. Der Body wird durch response.json() eingelesen und geparst. Die erhaltenen Daten werden auf der Type-Ebene zunächst als unknown behandelt.
// 6. Durch validator(data) wird zur Runtime die übergebene Type-Guard-Funktion mit den tatsächlich erhaltenen Daten aufgerufen.
// 7. Gibt diese Funktion false zurück, wird durch throw ein Error geworfen.
// 8. Auf der Type-Ebene erkennt TypeScript durch den Type Predicate und Control Flow Analysis, dass data nach dem if-Block auf T genarrowed werden darf.
// 9. Die validierten Daten werden zurückgegeben und das Promise von fetchData() wird mit diesem Wert erfüllt.
//
// Die konkreten Type Guards sind weiterhin erforderlich, weil fetchData() selbst nicht weiß, welche Properties und Datentypen für User, Post usw. überprüft werden müssen.
// Der Vorteil ist, dass wir die gemeinsame Logik für HTTP-Requests, HTTP-Statusprüfung, JSON-Parsing, Aufruf der Validierungsfunktion und Fehlerbehandlung nur einmal implementieren müssen.
// Lediglich URL, erwarteter Datentyp und konkrete Validierungsfunktion unterscheiden sich zwischen den Aufrufen.
// Dadurch reduzieren wir Code-Duplikation und erhalten eine wiederverwendbare API-Funktion mit Runtime-Validierung und statisch typisierten Rückgabewerten.


// 15. Betrachte die folgenden Aufrufe der generischen API-Funktion.
/*
const user = await fetchData<User>(userUrl, isUser);

const post = await fetchData(postUrl, isPost);

const users = await fetchData(usersUrl, isUserArray);

const [user02, post02] = await Promise.all([
    fetchData(userUrl, isUser),
    fetchData(postUrl, isPost)
]);

const invalidPost = await fetchData(userUrl, isPost);
*/
// Warum übergeben wir isUser statt isUser()?
// Was wird beim Aufruf automatisch inferiert und anhand
// welcher Typinformationen geschieht dies?
// Welche Typen besitzen die jeweiligen Ergebnisvariablen?
// Werden die Requests bei Promise.all() sequenziell oder
// concurrent ausgeführt?
// Warum erlaubt TypeScript den letzten Aufruf, obwohl wir
// einen User laden und mit isPost validieren?
// Was passiert beim letzten Aufruf zur Runtime?
//
// Antwort: Siehe Fragen davor

// Antwort: Hier fehlen noch einige eigenständige Aspekte, insbesondere zur Type Inference, zu Promise.all() und zur Verwendung eines falschen Validators.
//
// 1. Warum isUser statt isUser()?
// Durch isUser übergeben wir die Funktion selbst als Argument. Innerhalb von fetchData() wird diese Funktion im Parameter validator entgegengenommen.
// Erst durch validator(data) wird die übergebene Funktion mit den tatsächlich erhaltenen API-Daten aufgerufen.
// Würden wir stattdessen isUser() schreiben, würden wir die Funktion bereits beim Aufruf von fetchData() ausführen und versuchen, deren Rückgabewert statt der Funktion selbst zu übergeben.
// Zusätzlich würde in diesem Beispiel das erforderliche Argument von isUser() fehlen.
//
// 2. Was wird automatisch inferiert?
// Der generische Typparameter T von fetchData() kann anhand des Funktionstyps des übergebenen Type Guards automatisch inferiert werden.
// Der Parameter validator besitzt den Funktionstyp Validator<T>, also (value: unknown) => value is T.
// isUser besitzt die Signatur (value: unknown) => value is User.
// TypeScript erkennt anhand des Type Predicates, dass T als User inferiert werden kann.
// Das funktioniert entsprechend auch bei isPost und isUserArray.
// Wichtig: T wird nicht anhand der tatsächlichen API-Daten oder des Inhalts der URL inferiert. Die Type Inference findet bereits zur Compile Time anhand der verfügbaren Typinformationen statt.
//
// 3. Typen der Ergebnisvariablen:
// user: User, da T explizit als User angegeben wird.
// post: Post, da T anhand von isPost als Post inferiert wird.
// users: User[], da T anhand von isUserArray als User[] inferiert wird.
// user02: User.
// post02: Post.
// invalidPost: Post auf der Type-Ebene, da T anhand von isPost als Post inferiert wird.
//
// 4. Promise.all():
// Beide fetchData()-Funktionen werden beim Auswerten des übergebenen Arrays aufgerufen, ohne dass zunächst auf die erste gewartet wird.
// Die HTTP-Requests können deshalb concurrent ausgeführt werden.
// Promise.all() erhält ein Promise<User> und ein Promise<Post> und gibt in diesem Beispiel ein gemeinsames Promise<[User, Post]> zurück.
// Durch await warten wir auf das Ergebnis dieses gemeinsamen Promises.
// Mittels Destructuring werden die beiden enthaltenen Ergebnisse den Variablen user02 und post02 zugewiesen.
// Die Ergebnisreihenfolge entspricht der Reihenfolge der übergebenen Promises und nicht deren zeitlicher Fertigstellungsreihenfolge.
//
// 5. Warum ist fetchData(userUrl, isPost) zur Compile Time erlaubt?
// Der Parameter url besitzt lediglich den Typ string. Es existiert keine typseitig definierte Verbindung zwischen einer bestimmten URL und dem von dieser URL gelieferten Datentyp.
// TypeScript überprüft deshalb lediglich, ob userUrl ein string und isPost ein kompatibler Type Guard ist.
// Anhand von isPost inferiert TypeScript T als Post, obwohl die URL auf einen User-Endpunkt verweist.
//
// 6. Was passiert beim letzten Aufruf zur Runtime?
// fetch() kann erfolgreich erfüllt werden und der HTTP-Status kann 200 OK sein.
// response.json() kann ebenfalls erfolgreich erfüllt werden, weil die erhaltenen Daten syntaktisch gültiges JSON sind.
// Anschließend wird durch validator(data) der Type Guard isPost mit den tatsächlich erhaltenen User-Daten aufgerufen.
// Wenn diese nicht die erforderliche Struktur eines Post besitzen, gibt isPost false zurück.
// Innerhalb von fetchData() wird daraufhin manuell ein Error geworfen. Da dieser nicht lokal behandelt wird, wird das eigene Promise von fetchData() rejected.
// Durch await fetchData(...) wird dieser Fehler beim Aufrufer geworfen und kann dort durch try/catch aufgefangen werden.
// Die Variable invalidPost erhält in diesem Fehlerfall keinen Wert, obwohl ihr statisch inferierter Typ Post ist.
// Die Runtime-Validierung verhindert hier also, dass wir die ungültigen Daten anschließend fälschlicherweise als Post weiterverwenden.