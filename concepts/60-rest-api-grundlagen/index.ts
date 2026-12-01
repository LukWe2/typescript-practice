// 1.

async function loadUser(id: number): Promise<unknown> {

    // 2.

    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    //3.

    if (!response.ok){

        throw new Error(`Request fehlgeschlagen! HTTP-Statuscode: ${response.status}`);
    }

    // 4.

    const data: unknown = await response.json();

    return data;
}


// 5.

async function main(): Promise<void> {

    try {

        const user = await loadUser(1);

        // funktioniert!
        console.log(user);

        // 7.

        // await nicht vergessen!
        const user02 = await loadUser(2);

        // funktioniert!
        console.log(user02);

        const user03 = await loadUser(99999);

        // User konnte nicht geladen werden! Error: Request fehlgeschlagen! HTTP-Statuscode: 404
        console.log(user03);

        // Hinweis: Durch das jeweilige await werden die drei HTTP-Requests sequenziell ausgeführt also nacheinander
        // Erst wenn der erste User vollständig geladen wurde, startest du den zweiten HTTP-Request
        // könnten die Requests mit Promise.all() oder anderer Promise-Funktion auch concurrent ausführen

    } catch (error){

        // 6.

        console.log("User konnte nicht geladen werden!", error);
    }
}

main().catch(console.error);



// 8.

// fetch() startet beim Aufruf die HTTP-Anfrage und gibt
// ein Promise<Response> zurück.

// Durch await fetch() erhalten wir bei erfolgreicher
// Erfüllung das tatsächliche Response-Objekt.

// response.ok prüft, ob der HTTP-Statuscode zwischen
// 200 und 299 liegt. Bei einem HTTP-Fehler wird das
// Promise von fetch() nicht automatisch rejected.

// Deshalb werfen wir bei !response.ok selbst einen Error.

// response.json() liest den Body ein, parst dessen
// JSON-Inhalt und gibt ein Promise<any> zurück.

// Durch await erhalten wir den tatsächlichen JavaScript-Wert,
// den wir zunächst als unknown typisieren.

// Durch return data wird das eigene Promise von loadUser()
// mit den erhaltenen Daten erfüllt.

// Wird innerhalb von loadUser() ein unbehandelter Fehler
// geworfen, wird das Promise von loadUser() rejected.

// main() wartet durch await loadUser() auf dessen Ergebnis.
// Bei einer Rejection wird der Fehler im catch-Block behandelt.


























































// 1. Was ist eine API und warum benötigen wir
// sie beispielsweise in einer React-Anwendung?
//
// Antwort: API heißt Application Programming Interface und ist eine Schnittstelle zwischen einem Programm und einem anderen System wie einem Server über ein Backend, was ermöglicht dass man auf bestimmte Funktionen oder Daten dieses anderen Systems über
// eine festgelegte Schnittstelle zugreifen kann. Dafür muss das Programm was Daten anfordert nicht wissen, wie diese gespeichert sind, sondern nur welche Endpunkte es gibt und wie es sich welche Daten holt.
// Für eine React-Anwendung kann es relevant sein, dass wir Profildaten eines Users darstellen wollen, die in einer Datenbank gespeichert sind. Dann würde man über eine API und einen festgelegten Endpunkt mittels einem HTTP Request
// diese Daten beim Backend anfordern, dieses würde sich die Daten aus der DB holen und zurückgeben mit einer HTTP Response. Dann kann man die Daten benutzen.

// Antwort: Vollständig richtig. Eine API stellt eine definierte Schnittstelle bereit, über die andere Programme auf Funktionen oder Daten zugreifen können. Der Client muss dabei nicht wissen, wie das Backend intern implementiert ist
// oder wie die Daten gespeichert werden. Er muss lediglich den API-Vertrag kennen, beispielsweise die Endpunkte, HTTP-Methoden und erwarteten Datenstrukturen.
// Dein Beispiel mit React, Backend und Datenbank ist korrekt. Allgemein müssen APIs allerdings nicht zwingend über ein Netzwerk oder einen Server bereitgestellt werden.


// 2. Was ist eine REST API und welche Rolle
// spielen Ressourcen und HTTP dabei?
//
// Antwort: REST API steht für Representational State Transfer und ist ein Architekturstil für die Gestaltung von Websschnittstellen. Es ist also keine Programmiersprache oder Bibliothek sondern beschreibt wie man Schnittstellen zu Webservern
// aufbaut und benutzt.
// Ressourcen sind das was eine REST API anbietet, also Daten die abgerufen, erstellt, verändert oder gelöscht werden können je nach Implementierung der Endpunkte.
// Nicht jede HTTP-API ist eine REST-API, REST APIs arbeiten mit HTTP Requests und Responses.

// Antwort: Richtig. REST steht für Representational State Transfer und ist ein Architekturstil, keine Programmiersprache, Bibliothek oder eigenständiges Protokoll.
// REST APIs stellen Ressourcen bereit, die über URLs identifiziert und beispielsweise über HTTP-Methoden abgerufen, erstellt, verändert oder gelöscht werden können.
// Eine Ressource ist dabei die adressierbare Entität, beispielsweise ein User, während der JSON-Body eine Repräsentation dieser Ressource enthält.
// Nicht jede HTTP-API ist automatisch eine REST API. REST beinhaltet weitere Architekturprinzipien, beispielsweise die Zustandslosigkeit (Statelessness).


// 3. Was ist ein API-Endpunkt?
// Was bedeutet beispielsweise:
//
// GET /api/users/42
//
// Antwort: Ein API Endpunkt ist ein konkreter Zugriffspunkt einer API in Form einer URL. Über diese URL fragt man dann die Daten an, die man von einem Server haben möchte.
// GET ist hier die HTTP-Funktion, die dem Server sagt dass man über den API-Endpunkt Daten erhalten möchte, der Link ist die Spezifikation des Endpunkts mit dem Bereich User der API den man anfragt und die konkrete Ressource 42, die man abrufen möchte.

// Antwort: Inhaltlich richtig. Ein API-Endpunkt bzw. eine konkrete API-Operation wird typischerweise durch die Kombination aus HTTP-Methode und URL beziehungsweise Pfad beschrieben.
// GET ist keine HTTP-Funktion, sondern eine HTTP-Methode. GET /api/users/42 bedeutet, dass die User-Ressource mit der ID 42 abgerufen werden soll.
// Die 42 ist der konkrete Wert eines Path-Parameters. GET /api/users/42 und DELETE /api/users/42 können trotz identischem Pfad unterschiedliche API-Operationen darstellen.


// 4. Was ist der Unterschied zwischen einem
// HTTP Request und einer HTTP Response?
//
// Antwort: Ein HTTP Request wird an einen Server vom Client geschickt und fragt Daten an, eine HTTP Response kommt vom Server und beinhaltet dann diese Daten wenn erfolgreich.
// Beide Protokolle enthalten einen Header und Body, eine Request eine HTTP-Methode wie GET und noch eine URL wo die HTTP Request angefragt wird, eine HTTP Response hat einen Statuscode der sagt wie der Request verarbeitet wurde.

// Antwort: Die grundlegende Kommunikationsrichtung ist richtig. Allerdings hast du bei der Beschreibung der Bestandteile einmal Request und Response verwechselt.
// HTTP ist außerdem das Protokoll, während Request und Response die innerhalb dieses Protokolls ausgetauschten Nachrichten sind.
//
// HTTP Request:
// - Wird vom Client an den Server geschickt.
// - Enthält eine HTTP-Methode, beispielsweise GET oder POST.
// - Enthält die Informationen über die angeforderte Zieladresse bzw. den Pfad.
// - Enthält Headers.
// - Kann einen Body enthalten.
//
// HTTP Response:
// - Wird vom Server an den Client geschickt.
// - Enthält einen HTTP-Statuscode, beispielsweise 200 oder 404.
// - Enthält Headers.
// - Kann einen Body mit den eigentlichen Antwortdaten enthalten.
//
// Bei HTTP/1.1 stehen die HTTP-Methode und der angeforderte Pfad in der Request Line, während der HTTP-Statuscode in der Status Line der Response steht.
// Der Statuscode ist somit von den gewöhnlichen HTTP-Headers getrennt.
// Nicht jeder HTTP Request dient außerdem dem Abrufen von Daten. Er kann beispielsweise auch Daten übermitteln, verändern oder löschen lassen.


// 5. Wofür werden die HTTP-Methoden
// GET, POST, PUT, PATCH und DELETE verwendet?
//
// Antwort: GET zum Daten abrufen, POST zum Daten erstellen oder Verarbeitung auslösen, PUT zum Ressource ersetzen, PATCH zum Ressource teilweise verändern wie einzelne Properties, DELETE zum Löschen von Ressourcen.

// Antwort: Vollständig richtig. Die typischen Verwendungszwecke der fünf HTTP-Methoden wurden korrekt beschrieben.
//
// GET: Ressource abrufen.
// POST: Daten übermitteln, Ressourcen erstellen oder eine Verarbeitung auslösen.
// PUT: Ressource vollständig ersetzen bzw. unter einer bestimmten URL anlegen.
// PATCH: Ressource teilweise verändern.
// DELETE: Ressource löschen.
//
// Das konkrete Verhalten hängt von der jeweiligen API-Implementierung ab.


// 6. Was macht die JavaScript-Funktion fetch()?
// Was gibt sie bei ihrem Aufruf zurück?
//
// Antwort: fetch() stellt eine HTTP Anfrage/Request an den in der als Parameter angegebene URL spezifizierten Server. Sie gibt ein Promise<Response> zurück, was in der Aufruferfunktion noch mit await gewartet werden muss, um das tatsächliche Response-Objekt
// zu erhalten und nicht nur das Promise. Ob dieses Promise schon erfüllt ist oder nicht hängt davon ab wie lange der Request dauert, es wird aber in jedem Fall ein Promise<Reponse> returned und in der aufrufenden Funktion muss awaited werden für die echten Daten.

// Antwort: Richtig. fetch() startet eine HTTP-Anfrage an die angegebene URL und gibt ein Promise<Response> zurück. Dieses Promise ist bei einer gewöhnlichen HTTP-Anfrage zunächst pending und wird erfüllt,
// sobald die HTTP-Response verfügbar ist, ohne dass der gesamte Body bereits eingelesen sein muss.
// Unabhängig davon, ob ein Promise noch pending oder bereits fulfilled ist, erhalten wir ohne await zunächst das Promise und nicht dessen Erfüllungswert.
// Durch await erhalten wir bei erfolgreicher Erfüllung das tatsächliche Response-Objekt. Alternativ könnte das Promise auch mit .then() verarbeitet werden.
// Bei einem Netzwerkfehler kann das Promise von fetch() rejected werden.


// 7. Welchen Typ besitzt response nach:
//
// const response = await fetch(url);
//
// Warum ist response nicht direkt ein User-Objekt?
//
// Antwort: response besitzt danach den Typ Reponse, da wir durch await das Promise<Response> auflösen. response ist nicht direkt ein User Objekt, weil die HTTP Response ein Response Objekt zurückgibt, mit Statuscode, Headern und Body.
// Im Body sind die tatsächlichen Daten enthalten, die die Properties eines User-Objekts enthalten können, man muss den Body aber mit .json() noch auslesen und von JSON in ein eigenes JavaScript Objekt parsen. Die .json() Funktion gibt auch ein
// Promise vom Typ Promise<any> zurück und muss deshalb für die richtigen Daten noch awaited werden in der Aufruferfunktion. Danach sollten wir die Daten aber nicht direkt als vom Typ User behandeln, sondern vom Typ unknown und mit einem Type Guard narrowen
// um sicherzugehen, dass die zurückgegebenen Daten die von uns erwartete Use-Shape entsprechen.

// Antwort: Sehr gut. await fetch(url) liefert bei erfolgreicher Erfüllung des Promises ein Response-Objekt. Dieses wird von der Fetch API bereitgestellt, ist bereits ein JavaScript-Objekt und stellt unter anderem
// Statuscode, Headers und Body bereit. Nicht das gesamte Response-Objekt liegt in JSON vor, sondern der Inhalt des Bodys kann JSON enthalten.
// response.json() liest diesen Body vollständig ein und parst dessen JSON-Inhalt zu einem JavaScript-Wert. Die Methode besitzt in den üblichen TypeScript-Typdefinitionen den Rückgabetyp Promise<any>.
// Durch das zweite await erhalten wir die tatsächlichen geparsten Daten, die wir zunächst als unknown typisieren sollten.
// Anschließend können wir mit einem korrekt implementierten Type Guard die Datenstruktur zur Runtime überprüfen und TypeScript zur Compile Time das Narrowing ermöglichen.
// Kleine Ergänzung: JSON kann neben Objekten auch Arrays, Strings, Numbers, Booleans und null enthalten. response.json() muss somit nicht zwingend ein Objekt als Erfüllungswert liefern.


// 8. Was machen response.status und response.ok?
// Warum ist es wichtig, response.ok zu prüfen?
//
// Antwort: Das von fetch() zurückgegebene Response Objekt (nachdem man das Promisey<Response> aufgelöst hat) gibt unter anderem ein status-Property zurück, die den HTTP-Statuscode der HTTP-Response enthält.
// response.ok ist ein Boolean, der angibt ob der HTTP-Statuscode im Erfolgsbereich zwischen 200 und 299 liegt. Wenn ok true ist, liegt der HTTP-Statuscode zwischen 200 und 299, wenn false dann außerhalb dieses Bereichs.
// Wichtig zu wissen ist, dass response.ok  nicht vom Server als Boolean mitgeschickt wird, sondern von der Fetch API anhand des Statuscodes bestimmt. fetch() selbst erkennt einen HTTP-Fehlerstatuscode nicht automatisch als geworfenen Fehler.
// Bei einem HTTP-Statuscode der nicht die Daten zurückgibt wird das Promise von fetch() trotzdem fulfilled. Man erhält also ein reguläres Response-Objekt.
// Außerdem muss zwischen HTTP-Fehlern und Netzwerkfehlern unterschieden werden, Netzwerkfehler fängt man mit try/catch auf und HTTP-Fehler mit response.ok.

// Antwort: Inhaltlich richtig. response.status und response.ok sind Properties des Response-Objekts und keine Methoden. response.status besitzt den Typ number und enthält den konkreten HTTP-Statuscode.
// response.ok besitzt den Typ boolean und gibt an, ob der HTTP-Statuscode zwischen 200 und 299 liegt. Der Boolean wird von der Fetch API anhand des Statuscodes bestimmt und nicht direkt vom Server übertragen.
//
// Wichtig ist die Unterscheidung zwischen HTTP-Fehlern und Netzwerkfehlern:
//
// HTTP-Fehler:
// Bei einer regulären HTTP-Fehlerantwort, beispielsweise mit Statuscode 400, 404 oder 500, wird das Promise von fetch() trotzdem fulfilled. Durch await erhalten wir somit ein reguläres Response-Objekt.
// Es wird kein automatischer JavaScript-Fehler geworfen und somit zunächst auch kein catch-Block ausgeführt. Deshalb prüfen wir response.ok und werfen gegebenenfalls selbst einen Fehler:
//
// if (!response.ok) {
//     throw new Error(`HTTP-Fehler: ${response.status}`);
// }
//
// Netzwerkfehler:
// Wenn beispielsweise keine Internetverbindung besteht oder der Server nicht erreichbar ist, erhalten wir keine reguläre HTTP-Response und das Promise von fetch() wird rejected.
// Da wir dieses Promise mit await abwarten, wird an der Stelle des await die Rejection als geworfener Fehler behandelt, den wir mit try/catch auffangen können.
//
// response.ok fängt somit selbst keine Fehler auf, sondern erkennt nicht erfolgreiche HTTP-Statuscodes. Durch throw erzeugen wir selbst einen Fehler, sodass sowohl HTTP-Fehler als auch Netzwerkfehler
// im selben catch-Block behandelt werden können.
// Außerdem bedeutet ein erfolgreicher HTTP-Status nicht zwingend, dass Daten im Body enthalten sind, beispielsweise bei 204 No Content.


// 9. Warum verwenden wir ein weiteres await bei:
//
// const data = await response.json();
//
// Was passiert hier im Unterschied zu await fetch()?
//
// Antwort: Bei await fetch() wird das Promise aufgelöst was das Reponse-Objekt beinhaltet, bei await response.json() wird ein Promise<any> zurückgegeben was den ausgelesenen und geparsten Body des Response Objekts enthält.
// Man braucht also den zweiten Schritt um die Daten als JavaScript Objekt aus dem Body des Response Objekts zu bekommen.

// Antwort: Die Grundidee ist richtig. Allerdings müssen wir zwischen dem Methodenaufruf und dem await-Ausdruck unterscheiden.
//
// fetch(url)            -> Promise<Response>
// await fetch(url)      -> Response
//
// response.json()       -> Promise<any>
// await response.json() -> any
//
// Nicht await response.json(), sondern response.json() selbst gibt ein Promise<any> zurück. Durch await erhalten wir anschließend den tatsächlichen Erfüllungswert dieses Promises.
// Durch das erste await erhalten wir das Response-Objekt, sobald die HTTP-Antwort verfügbar ist. Der Body muss zu diesem Zeitpunkt noch nicht vollständig eingelesen sein.
// Durch das zweite await warten wir darauf, dass der Body vollständig eingelesen und als JSON geparst wurde.
// Anschließend erhalten wir den tatsächlichen JavaScript-Wert und nicht mehr das Promise. Wir benötigen await bzw. einen anderen Mechanismus wie .then() auch dann, wenn das Promise bereits erfüllt ist,
// da ein erfülltes Promise nicht mit seinem Erfüllungswert gleichzusetzen ist.


// 10. Warum sollten Daten aus einer REST API
// zunächst als unknown betrachtet werden?
//
// Antwort: Weil es nicht sicher ist, dass die Daten die Shape haben also den Typen, mit dem wir im späteren Programmverlauf arbeiten. Wenn dann eine Methode aufgerufen wird auf einen Wert der so garnicht existiert oder von einem anderen Typ ist,
// wird ein Fehler geworfen und das Programm kann so nicht ausgeführt werden.
// Mit einem Type Guard können wir sowohl auf Typebene prüfen ob wir die Funktionen für bestimmte Typen benutzen dürfen schon zur Compile Time und zur Runtime prüfen wir dann ob die Daten so benutzt werden dürfen.
// Zur Compile Time analysiert der TypeScript-Compiler den geschriebenen Code, ohne das Programm tatsächlich auszuführen. Es wird unter anderem geprüft: Ob die Operationen innerhalb des Funktionsbodys typseitig erlaubt sind,
// ob die Funktion mit einem kompatiblen Argument aufgerufen wird, welche Typen die Variablen an verschiedenen Stellen im Code besitzen, ob Property-Zugriffe und Funktionsaufrufe typseitig erlaubt sin etc.
// Zur Runtime wird der tatsächliche JavaScript-Code ausgeführt, dann sind auch die tatsächlichen Daten der REST API vorhanden, da wir diese ja awaiten.

// Antwort: Sehr gut. TypeScript kann zur Compile Time nicht wissen, welche tatsächlichen Daten ein externer Server später zur Runtime zurückgeben wird. Deshalb behandeln wir externe Daten zunächst als unknown,
// statt beispielsweise durch eine Type Assertion mit as User einfach zu behaupten, dass die Daten bereits dem erwarteten Typ entsprechen.
//
// Ein korrekt implementierter Type Guard verbindet dabei zwei Ebenen:
//
// Type-Ebene (Compile Time):
// Der TypeScript-Compiler analysiert unseren geschriebenen Code, ohne diesen tatsächlich auszuführen. Er prüft anhand der vorhandenen Typinformationen unter anderem die Typkompatibilität, Property-Zugriffe,
// Funktionsaufrufe und Operationen. Durch die Type-Guard-Signatur, beispielsweise value is User, weiß TypeScript, dass es bei einem Rückgabewert von true den Typ des übergebenen Arguments auf User narrowen darf.
// TypeScript überprüft allerdings nicht, ob der Funktionsbody des Type Guards diese Behauptung tatsächlich korrekt beweist. Es vertraut der Type-Guard-Signatur.
//
// Runtime-Ebene:
// Die tatsächlichen API-Daten liegen jetzt nach erfolgreicher Ausführung der HTTP-Anfrage und dem Parsen des Bodys vor. Der JavaScript-Code innerhalb des Type Guards wird tatsächlich ausgeführt.
// Durch Prüfungen mit beispielsweise typeof, in und Array.isArray() können wir überprüfen, ob die erwarteten Properties vorhanden sind und ob deren tatsächliche Werte den erwarteten Datentypen entsprechen.
// Beispielsweise können wir prüfen, ob eine id-Property existiert und deren tatsächlicher Wert eine Number ist, sowie ob eine name-Property existiert und deren tatsächlicher Wert ein String ist.
// Basierend auf diesen tatsächlichen Runtime-Prüfungen gibt der Type Guard true oder false zurück.
//
// Somit findet zur Compile Time das Narrowing anhand der Type-Guard-Signatur statt, während zur Runtime die tatsächlichen Werte und Datenstrukturen durch den implementierten Funktionsbody validiert werden.
// Die Typannotation unknown selbst führt noch keine Runtime-Prüfung durch. Ebenso führt eine Type Assertion wie as User keine Runtime-Validierung durch.


// 11. Was passiert zeitlich, wenn main() mit
// await loadUser(1) eine async-Funktion aufruft,
// die wiederum await fetch(...) verwendet?
//
// Welche Funktion wartet auf welche?
//
// Antwort: In main() wird await loadUser(1) ausgeführt, wodurch erst ohne Effekt von await in die loadUser() Funktion geht und gestartet wird und dessen Code ausgeführt wird. Wenn wir innerhalb dessen await fetch() aufrufen, gehen wir erst auch wieder in
// die fetch() Funktion und führen deren Body aus, ohne zu warten erstmal. fetch() gibt jetzt ein Promise zurück, entweder dadurch dass innerhalb von fetch() nochmal auf eine andere async Funktion awaited wird, oder weil die Funktion komplett durchläuft
// oder weil mit .then() oder anders das Promise zurückgegeben wird. Innerhalb von loadUser() warten wir auf das Promise von fetch() durch das await fetch()
// Dadurch dass wir innerhalb von loadUser() awaiten, wird das unerfüllte Promise von loadUser() an main() zurückgegeben, da wir in main() ebenfalls await loadUser(1) schreiben, warten wir auch hier auf die Erfüllung dieses Promise.
// Da wir hier wieder await schreiben (await loadUser(1)) gibt main() ebenfalls ein unerfülltes Promise zurück, da es aber die Funktion auf höchster Ebene ist, wird dieses nicht an eine weitere Funktion weitergegeben.

// Antwort: Der grundlegende Ablauf der verschachtelten asynchronen Funktionen wurde richtig verstanden. Zwei Präzisierungen sind allerdings wichtig: fetch() muss intern nicht zwingend await oder .then() verwenden,
// um ein noch ausstehendes Promise zurückzugeben. Außerdem gibt auch main() ihr eigenes Promise an die Stelle zurück, an der main() aufgerufen wurde.
//
// Vollständiger zeitlicher Ablauf:
//
// 1. main() wird aufgerufen und erreicht await loadUser(1). Obwohl await vor dem Funktionsaufruf steht, wird zuerst loadUser(1) aufgerufen und deren Funktionsbody beginnt mit seiner Ausführung.
//
// 2. loadUser() erreicht await fetch(url). Auch hier wird zunächst fetch() aufgerufen, bevor await auf dessen Rückgabewert angewendet werden kann.
//
// 3. fetch() startet die HTTP-Anfrage und gibt ein normalerweise noch ausstehendes Promise<Response> an die aufrufende Funktion loadUser() zurück.
//    Wie fetch() dieses Promise intern verwaltet, ist für uns als Aufrufer nicht entscheidend. Es muss innerhalb von fetch() nicht zwingend ein weiteres await existieren.
//    Eine Funktion kann auch ohne await ein noch ausstehendes Promise zurückgeben, wie wir bereits anhand unserer delay()-Funktion gelernt haben.
//
// 4. Jetzt greift das await innerhalb von loadUser(). loadUser() wartet auf das Promise von fetch(), pausiert und gibt beim ersten await ihr eigenes, noch ausstehendes Promise<unknown> an main() zurück.
//
// 5. Da innerhalb von main() ebenfalls await vor dem Aufruf von loadUser(1) steht, wartet main() auf das Promise von loadUser(). Dadurch pausiert auch main() und gibt ihr eigenes,
//    noch ausstehendes Promise<void> an die Stelle zurück, an der main() aufgerufen wurde.
//
// 6. Sobald das Promise von fetch() erfolgreich erfüllt wurde, wird loadUser() fortgesetzt. Der Erfüllungswert des Promises, also das Response-Objekt, wird in der Variable response gespeichert.
//
// 7. loadUser() prüft anschließend response.ok. Wenn die HTTP-Response einen nicht erfolgreichen Statuscode enthält, wird ein Error geworfen.
//    Wird dieser Error nicht innerhalb von loadUser() behandelt, wird das eigene Promise von loadUser() rejected. Durch das await in main() wird der Fehler dort geworfen und kann mit try/catch aufgefangen werden.
//
// 8. Bei erfolgreichem HTTP-Status ruft loadUser() die Methode response.json() auf. Diese liest den Body ein und parst den JSON-Inhalt zu einem JavaScript-Wert.
//    response.json() gibt wiederum ein Promise zurück, auf dessen Erfüllung loadUser() durch das zweite await wartet.
//
// 9. loadUser() pausiert dadurch erneut. Dabei wird aber kein weiteres eigenes Promise von loadUser() an main() zurückgegeben. Das ursprüngliche Promise wurde bereits beim ersten await an main() zurückgegeben
//    und bleibt weiterhin pending.
//
// 10. Sobald das Promise von response.json() erfolgreich erfüllt wurde, wird loadUser() fortgesetzt. Die geparsten Daten werden in der Variable data gespeichert, die wir als unknown typisiert haben.
//
// 11. loadUser() führt return data aus. Dadurch wird das eigene Promise<unknown> von loadUser() mit den tatsächlichen Daten erfüllt.
//
// 12. main() wird nach await loadUser(1) fortgesetzt, erhält die tatsächlichen Daten und kann diese anschließend verwenden.
//
// 13. Wenn main() vollständig und erfolgreich abgeschlossen wurde, wird ihr eigenes Promise<void> mit undefined erfüllt.
//
// Wichtig: Auch main() verhält sich wie jede andere async-Funktion. Bei const mainPromise = main() würden wir das Promise<void> von main() in einer Variable speichern.
// Bei main().catch(console.error) verwenden wir direkt die .catch()-Methode auf diesem Promise.
// Dass main() die äußerste von uns selbst definierte Funktion ist, bedeutet nicht, dass sie kein Promise an ihren Aufrufer zurückgibt. 
// Wenn man nur "main(;" auf Top-Level des Programms schreibt, wird das Promise ebenfalls zurückgegeben, aber wir speichern es nicht und verarbeiten es auch nicht weiter.


// 12. Haben wir mit loadUser() eine eigene
// REST API erstellt oder eine bestehende
// REST API angebunden?
//
// Antwort: Mit loadUser() haben wir nur eine REST API angebunden, nicht neu erstellt. Wir haben lediglich eine Funktion geschrieben, die dynamisch ein HTTP-Request an einen API Endpunkt eines Servers schickt und Daten anfragt.
// Bei der Erstellung einer API würden wir serverseitig Code schreiben, der selbst API Endpunkte definiert, die man dann wiederum anbinden kann.

// Antwort: Vollständig richtig. Mit loadUser() haben wir eine bereits existierende REST API angebunden. Unsere Funktion arbeitet als Client und sendet einen HTTP Request an einen vorhandenen API-Endpunkt.
// Bei der Entwicklung einer eigenen REST API würden wir dagegen serverseitig beispielsweise mit Node.js und Express eigene Endpunkte implementieren, eingehende HTTP Requests verarbeiten, gegebenenfalls mit einer
// Datenbank kommunizieren und HTTP Responses mit entsprechenden Statuscodes, Headers und gegebenenfalls einem Body erzeugen.
// Diese selbst entwickelten API-Endpunkte könnten anschließend wiederum durch andere Anwendungen mit fetch() angesprochen werden.