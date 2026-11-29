function delay(ms: number): Promise<void> {
    return new Promise<void>((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function saveUser(name: string): Promise<string> {
    console.log(`${name}: Start`);

    await delay(1000);

    console.log(`${name}: Fertig`);

    return `${name} gespeichert`;
}

const users = ["Lukas", "Anna", "Max"];

// 2.

async function main(): Promise<void> {

    const promises = users.map(async (user) => {

        const result = await saveUser(user);

        return result;
    })

    console.log("map ist fertig");



    // 3.

    const results = await Promise.all(promises);

    console.log(results);


    // 4.

    // geht auch weil saveUser(user) bereits ein Promise<string> zurückgibt
    // Der Callback muss deshalb nicht selbst async sein, wenn er dieses Promise nur unverändert weitergeben möchte
    const promisesNotAsync = users.map((user) => {

        return saveUser(user);
    })


    // 5.

    const resultsForOf = [];

    for (const user of users) {

        const result = await saveUser(user);

        resultsForOf.push(result);
    }
}


main().catch(console.error);


    // 6.

    // 1. Funktion 2 wartet auf Funktion 3, wenn beim Aufruf der Funktion 3 await geschrieben wird. Dann gibt die aufrufende Funktion 2 (Achtung: nicht aufgerufene Funktion vor der await steht) ein noch
    // nicht erfültes Promise an die Funktion 1 noch eine Ebene darüber zurück, also die Funktion 1, die wiederum Funktion 2 aufruft. 
    // Dann muss man wieder schauen, ob die Funktion 1 eine Ebene drüber auch diese Funktion 2 awaited oder nicht

    // 2. Die einzelnen Promises werden zurückgegeben, wenn innerhalb der asynchronenen Funktion die gerade läuft ein await kommt also auf eine andere Funktion gewartet wird,d dann wird das nicht erfüllte Promise dieser Funktion returned
    // oder wenn eine asynchrone Funktion komplett durchläuft und somit erfüllt wird, dann wird das erfüllte Promise returned
    // Verbesserung: Beim Aufruf einer async-Funktion wird automatisch ein eigenes Promise erstellt und der Funktionskörper beginnt mit seiner Ausführung. Wenn die Funktion bei ihrem ersten await pausiert, kann sie ihrem Aufrufer bereits dieses eigene, noch ausstehende Promise zurückgeben.
    // Der Aufrufer muss also nicht warten, bis die asynchrone Funktion vollständig abgeschlossen ist.
    // Enthält die Funktion kein await, wird ihr Funktionskörper zunächst vollständig ausgeführt. Danach erhält der Aufrufer ihr Promise, das bei normaler Rückgabe eines Werts bereits erfüllt ist.
    // Wichtig: Das Promise wird pro Funktionsaufruf nur einmal zurückgegeben, auch wenn die Funktion mehrere await-Anweisungen besitzt.

    // 3. Die Promises werden erfüllt wenn die Daten zurückgegeben werden, das kann eben direkt passieren wenn eine asynchrone Funktion durchläuft oder wenn innerhalb dieser Funktion eine andere asynchrone Funktion awaited wird, 
    // dann erst später

    // 4. Weil die nicht erfüllten Promises von der Callback-Funktion zurückgegeben werden weil innerhalb der Callback-Funktion awaited steht und somit auf eine adnere Funktion gewartet wird, und die map-Funktion nicht auf die Callback-Funktion
    // wartet da vor dieser kein await steht. Man muss eine Funktion die ein nicht erfülltes Callback zurückgibt aber zwingend awaiten (also await vorher schreiben vor den Aufruf) auch wenn das Promise schon erfült ist, sonst hat man immer nur das Promise und nicht die Daten daraus

    // Verbesserung: map() ist eine synchrone Array-Methode und ruft die Callback-Funktion für jedes Arrayelement einzeln auf. Ist der Callback asynchron, gibt jeder Callback-Aufruf ein Promise zurück. 
    // Wenn der Callback bei einem eigenen await pausiert, kann map() bereits dessen noch ausstehendes Promise erhalten. Da map() den Callback-Aufruf selbst nicht awaited, sammelt es dieses Promise und ruft direkt den nächsten Callback auf.
    // Wichtig: Das await innerhalb des Callbacks pausiert den Callback, aber nicht map()
    // Du hast geschrieben, dass man eine Funktion, die ein Promise zurückgibt, zwingend mit await aufrufen muss. Das stimmt nicht ganz. Wir können ein Promise auch ohne await zunächst speichern und später darauf warten.
    // Oder es beispielsweise mit .then() verarbeiten oder mit anderen Promises an Promise.all() übergeben.

    // 5. Promise.all() erstellt ein einziges Promise und wartet auf mehrere Promises, erst wenn alle Promises innerhalb Promise.all() erfüllt sind, ist das Gesamtpromise von Promise.all() erfüllt und die Werte daraus verwendbar, diese kann man
    // z.B. mit Destructuring in einzelne Variablen speichern (das Ergebnis ist ein Array aus den Werten).

    // 6. for ... of ist sequenziell, weil hier die Funktion an sich awaited wird auf oberster Ebene sozusagen und nicht innerhalb einer Callback-Funktion. Somit ist es nicht wie bei .map(), dass die Callback-Funktion ein nicht-erfülltes Promise
    // zurückgibt das nicht awaited wird weil es einfach keine Callback-Funktion gibt































































// 1. Was passiert zeitlich, wenn eine async-Funktion
// ohne await aufgerufen wird?
//
// Antwort:
// Antwort:


// 2. Warum wird bei await saveUser(user)
// zunächst saveUser() aufgerufen, bevor das
// await wirken kann?
//
// Antwort:
// Antwort:


// 3. Was passiert, wenn saveUser() bei
// await delay(1000) pausiert?
// Wann erhält der Callback das Promise von saveUser()?
//
// Antwort:
// Antwort:


// 4. Wann erhält map() das Promise des
// asynchronen Callback-Aufrufs und warum?
//
// Antwort:
// Antwort:


// 5. Wie oft wird die Callback-Funktion hier
// aufgerufen und warum?
//
// const users = ["Lukas", "Anna", "Max"];
//
// users.map(async (user) => {
//     await saveUser(user);
// });
//
// Antwort:
// Antwort:


// 6. Warum kann map() bereits den Callback
// für Anna aufrufen, obwohl der Callback
// für Lukas noch auf saveUser() wartet?
//
// Antwort:
// Antwort:


// 7. Welchen Typ besitzt promises und warum?
//
// const promises = users.map(async (user) => {
//     return await saveUser(user);
// });
//
// Angenommen, saveUser() liefert Promise<string>.
//
// Antwort:
// Antwort:


// 8. Was bewirkt await Promise.all(promises)?
// Welche Funktion wird dadurch pausiert?
//
// Antwort:
// Antwort:


// 9. Warum funktioniert diese Variante ebenfalls?
//
// const promises = users.map((user) => saveUser(user));
//
// Obwohl der Callback nicht async ist.
//
// Antwort:
// Antwort:


// 10. Warum ist forEach(async ...) ungeeignet,
// wenn wir auf alle Speicheroperationen
// warten möchten?
//
// Antwort:
// Antwort:


// 11. Warum führt for...of mit await die
// Operationen sequenziell aus?
//
// Antwort:
// Antwort: