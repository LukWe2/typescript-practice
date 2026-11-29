// 1.
// Erstelle einen generischen Typ:
//
// Result<T, E>
//
// mit zwei Varianten:
//
// Erfolg:
// success: true
// data: T
//
// Fehler:
// success: false
// error: E
export {};
// 2.
// Erstelle:
//
// type User = {
//     id: number;
//     name: string;
// };
// 3.
// Erstelle:
//
// type UserError =
//     | "NOT_FOUND"
//     | "INVALID_ID";
// 4.
// Schreibe:
//
// async function getUser(
//     id: number
// ): Promise<Result<User, UserError>>
//
// Verhalten:
//
// id <= 0
// → Fehler "INVALID_ID"
//
// id !== 1
// → Fehler "NOT_FOUND"
//
// id === 1
// → erfolgreicher User mit:
// id: 1
// name: "Lukas"
//
// Verwende für die erwartbaren Fehler KEIN throw,
// sondern returne die jeweilige Result-Variante.
// 5.
// Rufe:
//
// const result = await getUser(1);
//
// auf.
//
// Prüfe anschließend:
//
// result.success
//
// Bei Erfolg:
// gib result.data.name aus.
//
// Bei Fehler:
// gib result.error aus.
// 6.
// Teste getUser() anschließend auch mit:
//
// -1
//
// und:
//
// 5
//
// Beobachte,
// dass das Promise trotzdem fulfilled wird,
// obwohl der Result-Wert einen fachlichen Fehler beschreibt.
// 7.
// Erstelle:
//
// class ApiError extends Error
//
// mit:
//
// statusCode: number
// 8.
// Schreibe einen zweiten Result-Type-Aufruf:
//
// async function loadProfile(
//     shouldFail: boolean
// ): Promise<Result<string, ApiError>>
//
// Bei shouldFail === true:
//
// return {
//     success: false,
//     error: new ApiError(
//         "Profile not found",
//         404
//     )
// };
//
// Sonst:
// Erfolg mit "Profile loaded".
// 9.
// Werte loadProfile() aus.
//
// Narrowe über:
//
// result.success
//
// und greife im Fehlerfall auf:
//
// result.error.message
// result.error.statusCode
//
// zu.
// 10.
// Schreibe zum Vergleich:
//
// async function loadProfileWithThrow(
//     shouldFail: boolean
// ): Promise<string>
//
// Bei Fehler:
// throw new ApiError(...)
//
// Sonst:
// return "Profile loaded"
//
// Verwende die Funktion mit try/catch.
//
// Erkläre in Kommentaren den Unterschied
// zu loadProfile() mit Result.
// 11.
// Erstelle einen komplexeren Fehlertyp:
//
// type ValidationError =
//     | {
//         type: "MISSING_NAME";
//     }
//     | {
//         type: "INVALID_AGE";
//         age: number;
//     };
//
// Schreibe:
//
// Result<User, ValidationError>
//
// und werte den Fehler über `error.type` aus.
// 12.
// Schreibe eine Funktion:
//
// async function createUser(
//     name: string,
//     age: number
// ): Promise<Result<User, ValidationError>>
//
// Regeln:
//
// leerer name
// → MISSING_NAME
//
// age < 0
// → INVALID_AGE
//
// sonst:
// erfolgreichen User zurückgeben.
// 13.
// Erkläre abschließend in Kommentaren:
//
// - was Result<T, E> beschreibt
// - Unterschied Erfolg / Fehler
// - warum es eine Discriminated Union ist
// - Unterschied Result-Fehler vs throw
// - wann das Promise fulfilled bzw. rejected ist
// - warum ein Fehler-Result trotzdem
//   ein fulfilled Promise sein kann
// - wann Result praktisch sinnvoll ist
// - wann throw weiterhin sinnvoll sein kann
//# sourceMappingURL=exercise.js.map