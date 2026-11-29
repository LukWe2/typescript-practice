// 1.
// wieder falsch, Typ A ist true und nicht string!
//const string01: A = "Hi";
const trueValue = true;
const hasIdUserTrueValue = true;
// Fehler: Type 'false' is not assignable to type 'true'.
// geht nicht, weil HasIdUserTrueType vom Literal Type true ist, somit können Werte die diesen Typen besitzen nur vom Typ true sein also nur true sein auch der Value.
//const hasIdUserFalseValue: HasIdUserTrueType = false;
const hasIdProcutFalseValue = false;
export {};
// 11.
// siehe Verständnisfragen
// 1. Wie ist die allgemeine Syntax eines Conditional Types
// und wie liest man sie sprachlich?
/*
T extends U ? X : Y
*/
// Antwort: Die allgemeine Syntax ist wie bei einem ternären Operator also Bedingungsoperator, sprich Bedingung ? wenn true : wenn false;.
// Man kann die Syntax oben lesen als T kompatibel mit U? Wenn ja/true dann ist der neue Typ gleich X, wenn nein/false dann Typ gleich Y.
// extends bedeutet hier, dass für ein true also dass X dem Typen zugewiesen wird, mindestens U beinhalten muss. Dabei gilt, dass wenn es sich bei U um einen Typ mit Properties handelt also eine Objektstruktur (wie { id: number }),
// dass auch weitere Properties
// enthalten sein dürfen, es muss nur mindestens U erfüllen.
// Antwort: Im Kern richtig. Die allgemeine Syntax ist `T extends U ? X : Y` und bedeutet:
// Ist T mit U kompatibel bzw. ist T U zuweisbar? Wenn ja, ergibt der Conditional Type X, ansonsten Y.
// Die Formulierung „T muss mindestens U beinhalten“ passt besonders gut bei strukturellen Objekttypen wie `{ id: number }`.
// Allgemeiner sollte man von Typ-Kompatibilität/Zuweisbarkeit sprechen, da Conditional Types auch mit primitiven Typen, Arrays, Funktionen, Promises usw. funktionieren.
// 2. Was bedeutet `extends` innerhalb eines Conditional Types?
// Prüft es, ob zwei Typen exakt identisch sind?
// Antwort: extends bedeutet hier, dass T mit U kompatibel sein muss, also T muss den Typen U erfüllen. Dabei stören nicht weitere Properties falls es sich um ein Typ mit Properties handelt also eine Objektstruktur (wie U = { id: number })
// also der Typ T darf weitere Properties erhalten und die Condition des Conditional Type wäre trotzdem true.
// Antwort: Genau richtig. `extends` prüft hier keine exakte Typgleichheit, sondern Typ-Kompatibilität bzw. Zuweisbarkeit.
// Bei strukturellen Objekttypen darf T deshalb zusätzliche Properties besitzen, solange alle von U verlangten Properties mit den richtigen Typen vorhanden sind.
// 3. Welcher Typ entsteht jeweils?
/*
type IsString<T> =
    T extends string
        ? true
        : false;

type A = IsString<string>;
type B = IsString<number>;
*/
// Antwort: Es entsteht der Typ (ACHTUNG FALSCH: string) true für type A, da string für den Generic T eingesetzt wird und somit der Typ "type IsString<string> = string extends string" ist, wobei string den Typen string erfüllt,
// weshalb die Condition true ist und dem Typ A der Literal Type true zugewiesen wird.
// bei type B ist der entstandene Typ widerum (ACHTUNG FALSCH: number) false, weil der Typ wäre "type IsString<number> = number extends string", was false ist, number erfüllt nicht den Typ string und die Condition wird false.
// Antwort: Hier ist eine wichtige Korrektur: A wird NICHT `string` und B wird NICHT `number`.
// Nach dem `?` steht der Typ `true` und nach dem `:` der Typ `false`. Deshalb:
/*
type A = true;
type B = false;
*/
// Für A wird geprüft: `string extends string` → true → nimm den Typ `true`.
// Für B wird geprüft: `number extends string` → false → nimm den Typ `false`.
// Der eingesetzte Typ T wird nur für die Bedingung verwendet. Welcher Typ am Ende entsteht, bestimmen die beiden Zweige nach `?` und `:`.
// 4. Warum ergibt folgendes Beispiel true?
/*
type HasId<T> =
    T extends { id: number }
        ? true
        : false;

type User = {
    id: number;
    name: string;
};

type Result = HasId<User>;
*/
// Antwort: weil für T in HasId User eingesetzt wird und der Typ somit "type HasId<User> = User extends { id: number }" ist, was true ergibt, da User den Typ { id: number } erfüllt, da er diese Property besitzt.
// Deswegen ist der Conditional Type true und das nach dem ? wird zugewiesen, in diesem Fall true.
// Antwort: Genau richtig. `User` besitzt mindestens die von `{ id: number }` verlangte Struktur. Die zusätzliche Property `name` stört nicht.
// Deshalb ist die Bedingung wahr und `Result` wird zum Literal Type `true`.
// 5. Was ist der Sinn von `never` in folgendem Conditional Type?
/*
type OnlyStrings<T> =
    T extends string
        ? T
        : never;
*/
// Antwort: Der Sinn ist, dass wenn die Condition false ist, also dass Typ T nicht den Typ string erfüllt, dass es dann keinen gültigen Typen gibt. Was wird dann aber zurückgegeben oder was passiert? Fehler geworfen=
// Antwort: Der erste Teil ist richtig. Wenn T kein string ist, ergibt der Conditional Type einfach den Typ `never`.
// Es wird dadurch KEIN Runtime-Fehler geworfen und auch keine Exception erzeugt, denn wir befinden uns nur auf der Type-Ebene.
// Beispiel:
/*
type A = OnlyStrings<string>; // string
type B = OnlyStrings<number>; // never
*/
// `never` bedeutet hier: Für diesen Zweig gibt es keinen möglichen gültigen Wert.
// Später wird das besonders nützlich, um Mitglieder aus Union Types herauszufiltern.
// 6. Was passiert bei verschachtelten Conditional Types?
/*
type TypeName<T> =
    T extends string
        ? "string"
        : T extends number
            ? "number"
            : "other";
*/
// Antwort: Bei verschachtelten Typen wird, wenn die true Condition (wie hier ? "string") nicht zutrifft, dass dann die Condition danach widerum geprüft wird (hier : T extends number) usw., d.h. das was bei einer nicht verschachtelten
// Conditional Type der false Pfad wäre, ist eine weitere Condition.
// Antwort: Genau richtig. Der False-Zweig enthält hier einfach einen weiteren Conditional Type.
// Das entspricht gedanklich einem `if / else if / else` auf der Type-Ebene:
// string → "string"
// number → "number"
// alles andere → "other".
// 7. Was ist der Unterschied zwischen einem Conditional Type
// und einem normalen JavaScript-if/else?
// Antwort: Der Unterschied ist, dass ein Conditional Type nur zur Compile Time also zur Typzeit existiert, er wird vor der Runtime also das Programm gestartet wird gelöscht. Er berechnet außerdem Typen also welcher Typ
// abhängig von anderen Typen genutzt/zugewiesen wird.
// Ein if-else Statement verarbeitet Werte zur Runtime.
// Antwort: Genau richtig. Conditional Types entscheiden auf der Type-Ebene zwischen Typen und verschwinden beim Kompilieren.
// Ein JavaScript-if/else prüft dagegen tatsächliche Runtime-Werte und führt abhängig davon echten Programmcode aus.
// 8. Kann ein Conditional Type überprüfen,
// ob Daten von einer API zur Runtime wirklich einem User entsprechen?
// Warum bzw. warum nicht?
// Antwort: Nein kann sie nicht, da der Conditional Type nur zur Typzeit existiert und nicht mehr zur Runtime, aber Daten von einer API kommen erst zur Runtime an und können deswegen nicht damit geprüft werden.
// Antwort: Genau richtig. Für unbekannte API-Daten brauchst du weiterhin echte Runtime-Prüfungen, z.B. einen Type Guard oder eine Assertion Function.
// Ein Conditional Type kann nur bereits vorhandene TypeScript-Typinformationen verarbeiten.
// 9. Welcher Typ entsteht hier?
/*
type ArrayOrSingle<T> =
    T extends any[]
        ? T
        : T[];

type A = ArrayOrSingle<string>;
type B = ArrayOrSingle<number[]>;
*/
// Antwort: Hier entsteht für type A der Typ string[], da für T string eingesetzt wird, somit ist der Typ "type ArrayOrSingle<string> = string extends any[]", und da string kein Array ist und any[] nicht erfüllt,
// wird die falsche Condition übernommen, was T[] ist, also string[], somit wird das für T eingesetzte string zu string[].
// Bei type B ist der Typ "type ArrayOrSingle<number[]> = number[] extends any[]" was true ist, weshalb die true Condition greift, was einfach T ist also das was eingesetzt wurde sozusagen, was number[] ist.
// Antwort: Genau richtig.
// A = string[], weil `string` kein Array ist und deshalb der False-Zweig `T[]` verwendet wird.
// B = number[], weil `number[]` bereits ein Array ist und deshalb der True-Zweig `T` unverändert zurückgegeben wird.
// 10. Was prüft dieser Type?
/*
type IsPromise<T> =
    T extends Promise<any>
        ? true
        : false;
*/
// Antwort: Dieser Typ prüft, ob der Typ T ein Promise ist, da Promises Promise<any> erfüllen.
// Antwort: Genau richtig. Der Conditional Type prüft auf der Type-Ebene, ob T mit `Promise<any>` kompatibel ist.
// `IsPromise<Promise<User>>` ergibt also `true`, während `IsPromise<User>` `false` ergibt.
// 11. Warum sind Conditional Types besonders wichtig
// für fortgeschrittene generische Utility Types?
// Antwort: Da Utility Types Prüfungen für einen Typen durchführen (wie NonNullable<T>) oder Änderungen auf Typen ausüben (wie (ACHTUNG FALSCH: Partial<T>)), und in der Implementierung Conditional Types sind.
// Antwort: Die Grundidee stimmt, aber nicht alle Utility Types verwenden Conditional Types.
// `NonNullable<T>`, `Exclude<T, U>` oder `Extract<T, U>` beruhen beispielsweise auf Conditional Types, weil abhängig von einer Typbedingung Typen behalten oder ausgeschlossen werden.
// `Partial<T>` basiert dagegen hauptsächlich auf einem Mapped Type und dem `?`-Modifier:
// `type MyPartial<T> = { [K in keyof T]?: T[K] }`.
// Conditional Types sind besonders wichtig, wenn ein generischer Typ abhängig davon, was T ist oder erfüllt, unterschiedliche Ergebnistypen erzeugen soll.
//# sourceMappingURL=index.js.map