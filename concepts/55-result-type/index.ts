// 1.

type Result<T, E> =
    
    | {

        success: true,
        data: T
    }
    |
    {

        success: false,
        error: E
    };


// 2.

type User = {

    id: number;
    name: string;
};


// 3.

type UserError = 

    | "NOT_FOUND"
    | "INVALID_ID";


// 4.

async function getUser(id: number): Promise<Result<User, UserError>> {

    if (id <= 0){

        return {

            success: false,
            error: "INVALID_ID"
        }
    }
    
    if (id !== 1){

        return {

            success: false,
            error: "NOT_FOUND"
        }
    }

    return {

        success: true,
        data: {

            id: 1,
            name: "Lukas"
        }
    }
};


// 5.

const result = await getUser(1);

if (result.success === true){

    console.log(result.data.name);
    
} else if (result.success === false){


    console.log(result.error)
};


// 6.

const result2 = await getUser(-1);
if (result2.success === true){

    console.log(result2.data.name);
} else if (result2.success === false){


    console.log(result2.error)
};


const result3 = await getUser(5);

if (result3.success === true){

    console.log(result3.data.name);
} else if (result3.success === false){


    console.log(result3.error)
};


// 7.

class ApiError extends Error {

    public statusCode: number;

    constructor(

        message: string,
        statusCode: number
    ) {

        super(message);

        this.statusCode = statusCode;
    }

};


// 8.

async function loadProfile(shouldFail: boolean): Promise<Result<string, ApiError>> {

    if (shouldFail === true){

        return {

            success: false,
            error: new ApiError("Profile not found", 404)
        };
    }

    return {

        success: true,
        data: "Profile loaded"
    }
}



// 9.

const result4 = await loadProfile(true);

if (result4.success === true){

    console.log(result4.data);
} else if (result4.success === false){

    console.log(result4.error.message);
    console.log(result4.error.statusCode);
}


// 10.

async function loadProfileWithThrow(shouldFail: boolean): Promise<string> {

    if (shouldFail === true){

        throw new ApiError("Error", 1)
    }

    return "Profile loaded";
};


try {

    const profile = await loadProfileWithThrow(true);

    console.log(profile);

} catch (error) {

    if (error instanceof ApiError) {
        console.log(error.message);
        console.log(error.statusCode);
    }
}

/*
loadProfile()
→ erwartbarer Fehler wird als Result zurückgegeben
→ Promise bleibt fulfilled
→ Prüfung über result.success

loadProfileWithThrow()
→ ApiError wird geworfen
→ Promise wird rejected
→ await wirft
→ try/catch nötig
*/


// 11

type ValidationError =
    | {

        type: "MISSING_NAME";
    }
    | {

        type: "INVALID_AGE";
        age: number;
    };


async function loadProfile2(shouldFail: boolean): Promise<Result<string, ValidationError>> {

    if (shouldFail === true){

        return {

            success: false,
            error: {

                type: "MISSING_NAME"
            }
        };
    }

    return {

        success: true,
        data: "Profile loaded"
    }
};


const result5 = await loadProfile2(true);

if (result5.success === false){

    console.log(result5.error.type);
}



// 12.


async function createUser(name: string,age: number): Promise<Result<User, ValidationError>> {

    if (name === ""){

        return {

            success: false,
            error: {

                type: "MISSING_NAME"
            }
        }
    } else if(age < 0){

        return {

            success: false,
            error: {

                type: "INVALID_AGE",
                age: age
            }
        }
    }

    return {

        success: true,
        data: {
            id: 2,
            name: "Anna"
        }
    }
}


// 13.

// siehe Verständnisfragen






























































// 1. Was beschreibt der generische Typ:
//
// Result<T, E>
//
// und wofür stehen T und E?
//
/*
type Result<T, E> =
    | {
        success: true;
        data: T;
    }
    | {
        success: false;
        error: E;
    };
*/
//
// Antwort: Der generische Typ Result<T, E> beschreibt einen Typen in Form einer Discriminated Union, die zwei Objektshapes enthält. Eine async-Funktion kann diese Objekte je nach Erfüllung der Operation innerhalb der Funktion returnen.
// Diese Objekte enthalten zwei Properties, eine success-Property mit true oder false, und entweder eine data-Property beim Erfolgreichen Ausführen der Operation innerhalb der async-Funktion (wie einen User fetchen von einer API) oder eine error-Property
// beim Fehlschlagen. Der Vorteil ist, dass man nicht mehr einfach nur manuelle Fehler werfen muss und dadurch das gesamte Promise der async-Funktion (nicht die inneren wie beim User fetchen) nicht rejected wäre, sondern trotzdem fulfilled aber mit einem Objekt,
// das als eine Property den Fehler enthält neben der success-Property. 
// Die äußere Funktion, die diese async-Funktion aufruft die vom Typ Resulty>T, E> ist (wie eine main() Funktion), kann dann das Ergebnis der async-Funktion verarbeiten, entweder die Daten aus der data-Property, oder den error aus der Error-Property,
// ohne dass das gesamte Promise rejected wäre.
// Die "innere" async-Funktion (die dann z.B. in main() aufgerufen wird), returned also ein Objekt in dieser Shape, und die Funktion die auf diese "innere" async-Funktion dann awaited, verarbeitet dieses returnte Objekt vom Typ Result<T, E>
// Das T steht dabei für den Typ der erfolgreichen Daten und wird dann für die data-Property eingesetzt im erfolgreichen Fall der Operationen innerhalb der async-Funktion, und das E für den Typ des Fehlers.

// Antwort: Inhaltlich sehr gut. T steht für den erfolgreichen Datentyp und E für den modellierten Fehlertyp. Wichtig nur: Die async-Funktion selbst ist nicht „vom Typ Result<T,E>“,
// sondern hat z.B. den Rückgabetyp `Promise<Result<T,E>>`. Nach `await` erhält die aufrufende Funktion dann einen Wert vom Typ `Result<T,E>`.
// Der Fehlerfall ist dabei ein normal zurückgegebener Wert und keine Promise-Rejection – solange nicht zusätzlich irgendwo eine echte Exception geworfen wird.


// 2. Warum ist Result<T, E>
// typischerweise eine Discriminated Union?
//
// Welches Property kann als Discriminator dienen?
//
// Antwort: Weil wir für den erfolgreichen Ablauf des Codes innerhalb der async-Funktion eine Objektshape wollen mit Properties: success: true und data: ...
// und eine Objektshape mit Properties: success: false und error: ...
// Die success Property kann als Discriminator dienen, die dann das Narrowing von TypeScript in der äußeren, der diese async-Funktion aufrufenden Funktion erlaubt.

// Antwort: Genau richtig. `success` ist der Discriminator, weil er die Literal Types `true` bzw. `false` besitzt.
// TypeScript kann dadurch unterscheiden, ob gerade die Variante mit `data: T` oder die Variante mit `error: E` vorliegt.


// 3. Welchen Typ liefert:
//
// async function getUser():
//     Promise<Result<User, ApiError>>
//
// beim direkten Aufruf getUser()?
//
// Und welchen Typ nach:
//
// const result = await getUser();
//
// Antwort: Beim direkten Aufruf ohne await liefert die Funktion ein Ergebnis vom Typ Promise<Result<User, ApiError>> also ein Promise, mit await liefert es dann ein Ergebnisobjekt vom Typ Result<User, ApiError>, der einer der Shapes der Discriminated Union enthält.

// Antwort: Genau richtig.
// `getUser()` -> `Promise<Result<User, ApiError>>`
// `await getUser()` -> `Result<User, ApiError>`
// Der konkrete Runtime-Wert ist anschließend entweder die Erfolgs- oder die Fehlervariante dieser Discriminated Union.


// 4. Was passiert mit dem Promise,
// wenn die Funktion folgendes returned:
//
// return {
//     success: false,
//     error: new ApiError(...)
// };
//
// Wird das Promise fulfilled oder rejected?
//
// Antwort: Es wird trotzdem fulfilled, was auch der Sinn des Result<T, E> Typ ist, da das Promise beim Aufruf der async-Funktion immer fulfilled ist, egal ob die Operation innerhalb der async-Funktion erfolgreich war oder nicht, weil wir nicht mehr manuell einen Fehler
// werfen, sondern ein Objekt mit diesen Properties returnen. Ein Promise bekommt den Zustand rejected, wenn innerhalb ein Fehler geworfen wird deswegen wäre das Gesamtpromise der async-Funktion beim Aufruf somit rejected gewesen.

// Antwort: Für genau diesen `return`-Fall richtig: Das Promise wird fulfilled und sein Wert ist `{ success: false, error: ... }`.
// Wichtig ist aber: Eine Funktion mit `Promise<Result<T,E>>` ist NICHT grundsätzlich immer fulfilled. Wenn innerhalb trotzdem eine unerwartete Exception geworfen und nicht behandelt wird,
// kann ihr Promise weiterhin rejected werden. Nur der modellierte Result-Fehler selbst ist ein normaler fulfilled Wert.


// 5. Was ist der zentrale Unterschied zwischen:
//
// throw new ApiError(...)
//
// und:
//
// return {
//     success: false,
//     error: new ApiError(...)
// };
//
// innerhalb einer async-Funktion?
//
// Antwort: Der zentrale Unterschied ist, dass beim ersten das Promise, was die async-Funktion zurückgibt, rejected wäre beim Aufruf, weil ein Werfen eines Fehler innerhalb einer async-Funktion das Promise dieser Funktion den Zustand rejected wird.
// Bei der zweiten Version wird jedoch kein Fehler geworfen (kein throw drin), sondern ein Objekt von einer bestimmten Shape bzw. von einem bestimmten Typen returned (mit zwei Propertes success und error), dadurch wird das Gesamtpromise der async-Funktion trotzdem fulfilled
// und man kann den Error (oder die Daten bei erfolgreichem Fall wenn man success: true und data: Daten returned) in der äußeren, aufrufenden Funktion normal benutzen.

// Antwort: Genau richtig.
// `throw new ApiError(...)` -> die async-Funktion endet fehlerhaft -> ihr Promise wird rejected.
// `return { success: false, error: ... }` -> die async-Funktion endet normal -> ihr Promise wird fulfilled und liefert ein Result-Objekt als Wert.
// Der Aufrufer behandelt den zweiten Fall deshalb über `result.success` statt über catch.


// 6. Warum braucht man für einen modellierten
// Result-Fehler normalerweise kein try/catch?
//
// Antwort: Weil die async-Funktion keinen manuellen Error mehr wirft, wodurch auch das Promise dieser async-Funktion nicht mehr den Zustand rejected bekommt, sondern normal returned, nämlich auch im Fehlerfall ein Objekt von der bestimmten Shape.

// Antwort: Genau. Für den MODELLIERTEN Result-Fehler braucht man normalerweise kein try/catch, weil dieser als normaler Wert zurückgegeben wird.
// Man prüft stattdessen z.B. `if (result.success) ... else ...`.
// Try/catch kann trotzdem weiterhin nötig sein, wenn die Funktion zusätzlich unerwartete Exceptions bzw. rejected Promises erzeugen kann.


// 7. Warum funktioniert:
//
// if (result.success) {
//     result.data;
// } else {
//     result.error;
// }
//
// typseitig?
//
// Antwort: Weil TypeScript narrowen kann basierend was für result returned wurde, durch den Typ Result<T, E> legen wir fest welche Properties das Objekt haben muss (success: true/false und data: ... oder error: ...).

// Antwort: Genau. Weil `Result<T,E>` eine Discriminated Union ist und `success` in den Varianten die Literal Types `true` bzw. `false` hat.
// Im True-Zweig narrowt TypeScript auf `{ success: true; data: T }`, im Else-Zweig auf `{ success: false; error: E }`.


// 8. Was passiert bei dieser Prüfung
// zur Runtime und was macht TypeScript
// zusätzlich zur Compile Time?
//
// if (result.success) { ... }
//
// Antwort: Es wird geprüft ob die success-Property von result (das was von der async-Funktion returned wurde) true ist, was der Diskriminator des Typs ist den wir für result festlegen, was dann von der async-Funktion returned werden muss.
// Zur Compile Zeit prüft TypeScript hier ob der Zweig erreicht wird, wenn ja muss success: true sein und narrowt auf die Erfolgsvariante die ja eine Property "data: ..."" hat, wodurch man dann result.data benutzen kann

// Antwort: Genau richtig. Zur Runtime prüft JavaScript den konkreten Boolean-Wert von `result.success`.
// Zur Compile Time führt TypeScript diese Prüfung nicht aus, sondern analysiert den möglichen Runtime-Kontrollfluss: Wenn der if-Zweig erreicht wird, muss `success: true` gelten.
// Dadurch wird `result` dort auf die Erfolgsvariante genarrowed.


// 9. Warum kann Result<T, E>
// bei erwartbaren fachlichen Fehlern
// sinnvoller sein als ausschließlich throw?
//
// Antwort: Weil nicht jeder Fehler eine Exception sein muss die das Programm potentiell unterbricht. Eine bereits benutzte E-mail oder ein nicht bestehender User kann das Programm auch weiterlaufen lassen, was mit Result<T, E> funktioniert,
// weil wir nicht mehr manuell in der async-Funktion einen Fehler werfen was das Promise was die async-Funktion den Zustand rejected werden lässt und das in der äußeren, aufrufenden Funktion als Error behandelt wird und somit das Programm unterbricht.

// Antwort: Grundidee richtig. Erwartbare fachliche Fälle wie „E-Mail bereits vergeben“ oder „User nicht gefunden“ können als normaler Teil des Funktionsvertrags modelliert werden.
// Kleine Präzisierung: Ein rejected Promise bzw. `throw` muss nicht automatisch das ganze Programm unterbrechen – der Fehler kann durch try/catch behandelt werden.
// Result macht den erwartbaren Fehlerfall aber explizit zum normalen Datenfluss und zwingt den Aufrufer typseitig stärker dazu, Erfolg und Fehler zu unterscheiden.


// 10. Warum sieht ein Aufrufer bei:
//
// Promise<Result<User, ApiError>>
//
// deutlicher mögliche Fehlerfälle
// als bei:
//
// Promise<User>
//
// Antwort: Weil man direkt sieht welcher Fehler bzw. welcher Fehlertyp potentiell returned werden kann und auch welcher Typ dann ein Ergebnis hat, wir returnen ja dann im Erfolgsfall und im Fehlverhalten ein Objekt mit genau diesen Properties,
// das Gesamtpromise bleibt aber FULFILLED für beide Fälle, das Promise was die async-Funktion returned hat also nicht mehr den Zustand rejected weil wir keinen manuellen Fehler mehr returnen.

// Antwort: Genau. `Promise<Result<User, ApiError>>` kodiert direkt im Rückgabetyp: erfolgreicher Wert = User, modellierter Fehler = ApiError.
// Bei `Promise<User>` sieht man am TypeScript-Rückgabetyp dagegen nicht, welche Exception-Typen die Funktion möglicherweise werfen könnte.
// Kleine Korrektur: Man „returned“ keinen manuellen Fehler mit throw – `throw` wirft ihn. Beim Result wird der ApiError dagegen tatsächlich als Property eines normalen Return-Werts zurückgegeben.


// 11. Muss E in Result<T, E>
// zwingend eine Error-Klasse sein?
//
// Welche anderen Typen wären möglich?
//
// Antwort: Nein es sind sonst auch alle Typen möglich wie string, number etc. weil es wie sonst auch nur ein Generic Type ist.

// Antwort: Genau richtig. E kann z.B. `string`, eine Literal Union, ein Objekttyp, eine Error-Klasse oder wiederum eine Discriminated Union sein.
// Beispiel: `"NOT_FOUND" | "UNAUTHORIZED"` oder `{ type: "INVALID_AGE"; age: number }`.


// 12. Bedeutet die Verwendung von Result<T, E>,
// dass eine Funktion überhaupt keine
// unerwarteten Exceptions mehr werfen kann?
//
// Antwort: Nein, eine Funktion die Result<T, E> bzw. ein Promise damit als Typ hat, kann trotzdem unerwartete Exceptions werfen, wie z.B. wenn innerhalb dieser Funktion andere Methoden oder Promises wie fetch() Fehler wirft.

// Antwort: Genau richtig. Result modelliert nur die Fehlerfälle, die du bewusst als Werte zurückgibst.
// Unerwartete Fehler können trotzdem auftreten und das Promise rejecten. Bei `fetch()` z.B. können Netzwerkfehler zu einer Rejection führen;
// HTTP-Statuscodes wie 404 oder 500 allein lassen fetch dagegen normalerweise nicht automatisch rejecten und müssen über `response.ok`/`response.status` geprüft werden.


// 13. Was ist der Unterschied zwischen:
//
// Promise<T>
//
// Result<T, E>
//
// Promise<Result<T, E>>
//
// Antwort: - Promise beschreibt ein asynchrones zuküfntiges Ergebnis von Typ T
// - Result<T, E> ist "nur" ein von uns festgelegter Typ also das selbst startet keine Async-Arbeit, wartet auf nichts, catcht keine Fehle und existiert nicht zur Runtime als TypeScript-
// Type, er beschreibt lediglich die Form des Wertes, den eine Funktion zurückgeben soll.
// - Promise<Result<T, E>> ist ein zukünftiges Ergebnis, das vom Typ her unser Result hat und entweder je nach Erfolg oder Fehler den Typ T oder Typ E hat

// Antwort: Die ersten beiden Punkte sind richtig. Beim dritten eine wichtige Präzisierung:
// `Promise<Result<T,E>>` ist ein zukünftiges Ergebnis, dessen AUFGELÖSTER WERT ein `Result<T,E>`-Objekt ist.
// Nach `await` erhält man also nicht direkt `T | E`, sondern entweder `{ success: true; data: T }` oder `{ success: false; error: E }`.
// Das äußere Promise beschreibt die Asynchronität, Result beschreibt die fachliche Erfolgs-/Fehlerstruktur des aufgelösten Wertes.