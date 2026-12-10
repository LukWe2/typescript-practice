// 1.
// Implementiere folgende eigene Fehlerklasse:
//
// class ValidationError extends Error
//
// Der Konstruktor soll eine Fehlermeldung entgegennehmen.
//
// Rufe den Konstruktor der Elternklasse auf und setze
// einen passenden Namen für deine Fehlerklasse.
//
// Erzeuge testweise eine Instanz von ValidationError
// und gib name, message und stack aus.




// 2.
// Implementiere folgende eigene Fehlerklasse:
//
// class HttpError extends Error
//
// Die Klasse soll folgende zusätzliche Property besitzen:
//
// readonly status: number
//
// Der Konstruktor soll eine Fehlermeldung und einen
// HTTP-Statuscode entgegennehmen.
//
// Erzeuge anschließend einen HttpError mit Statuscode 404
// und gib name, message und status aus.
//
// Überprüfe mit instanceof, ob das Objekt:
//
// - eine Instanz von HttpError ist,
// - eine Instanz von Error ist,
// - eine Instanz von ValidationError ist.
//
// Versuche außerdem testweise, status nachträglich
// zu verändern und kommentiere die Anweisung wieder aus.




// 3.
// Implementiere die beiden weiteren Fehlerklassen:
//
// class NetworkError extends Error
//
// class ParseError extends Error
//
// Beide Konstruktoren sollen folgende Parameter besitzen:
//
// message: string
// cause?: unknown
//
// Speichere den ursprünglichen Fehler mithilfe des
// Konstruktors der Elternklasse als cause.
//
// Setze jeweils einen passenden Fehlernamen.




// 4.
// Implementiere folgende Funktion:
//
// function testErrorWrapping(): void
//
// Wirf innerhalb eines try-Blocks absichtlich einen TypeError.
//
// Fange diesen Fehler auf und wirf stattdessen einen
// NetworkError, der den ursprünglichen Fehler als
// cause enthält.
//
// Rufe testErrorWrapping() innerhalb eines weiteren
// try/catch-Blocks auf.
//
// Überprüfe, ob der aufgefangene Fehler ein NetworkError ist,
// und gib dessen name und message aus.
//
// Überprüfe anschließend, ob cause ein TypeError ist,
// und gib nach erfolgreichem Narrowing auch dessen
// message aus.




// 5.
// Implementiere folgende zwei asynchrone Funktionen:
//
// async function lowerFunction(): Promise<string>
//
// async function upperFunction(): Promise<void>
//
// lowerFunction() soll absichtlich einen TypeError werfen,
// diesen intern auffangen und einen alternativen
// String zurückgeben.
//
// upperFunction() soll lowerFunction() innerhalb eines
// try/catch-Blocks awaiten und das Ergebnis ausgeben.
//
// Teste anschließend zwei Varianten von lowerFunction():
//
// a) Fehler auffangen und alternativen String zurückgeben.
//
// b) Fehler auffangen und durch throw error erneut werfen.
//
// Beobachte jeweils die Konsolenausgaben von upperFunction().




// 6.
// Implementiere folgende generische asynchrone Funktion:
//
// async function fetchData<T>(
//     url: string,
//     validator: Validator<T>
// ): Promise<T>
//
// Die Funktion soll:
//
// a) Einen GET-Request durchführen.
//
//    Fange Fehler von fetch() lokal auf und wirf
//    einen NetworkError mit dem ursprünglichen Fehler
//    als cause.
//
// b) Den HTTP-Status überprüfen.
//
//    Wirf bei einem nicht erfolgreichen HTTP-Status
//    direkt einen HttpError mit dem Statuscode.
//
// c) Den Response-Body als JSON einlesen und parsen.
//
//    Fange Fehler von response.json() lokal auf und
//    wirf einen ParseError mit dem ursprünglichen Fehler
//    als cause.
//
// d) Die erhaltenen Daten zunächst als unknown behandeln.
//
// e) Die übergebene Validierungsfunktion aufrufen.
//
//    Wirf bei ungültigen Daten direkt einen
//    ValidationError.
//
// f) Die validierten Daten zurückgeben.
//
// Verwende separate try/catch-Blöcke für die beiden
// automatisch durch await geworfenen Fehler.
//
// Verwende keine Type Assertion mit as T.




// 7.
// Implementiere folgende zentrale Funktion:
//
// function handleApiError(error: unknown): void
//
// Unterscheide mithilfe von instanceof zwischen:
//
// - NetworkError
// - HttpError
// - ParseError
// - ValidationError
// - sonstigen Error-Objekten
// - sonstigen geworfenen Werten
//
// Gib für jede Fehlerart eine passende Meldung aus.
//
// Gib bei NetworkError und ParseError zusätzlich
// die ursprüngliche Ursache (cause) aus.
//
// Gib bei HttpError zusätzlich den Statuscode aus.
//
// Teste die Funktion außerdem mit folgenden Argumenten:
//
// new Error("Unbekannter Fehler")
// "Ein Fehler"
// 42
// null




// 8.
// Erweitere handleApiError() so, dass bei einem HttpError
// zusätzlich anhand des Statuscodes zwischen folgenden
// Situationen unterschieden wird:
//
// 401: Anmeldung erforderlich
// 403: Keine Berechtigung
// 404: Ressource nicht gefunden
// 429: Zu viele Anfragen
// 500: Interner Serverfehler
// Sonstige: Allgemeiner HTTP-Fehler
//
// Teste die Funktion mit selbst erzeugten HttpError-Objekten
// mit unterschiedlichen Statuscodes.




// 9.
// Implementiere folgende asynchrone Funktion:
//
// async function testSuccessfulRequests(): Promise<void>
//
// Lade mithilfe von fetchData():
//
// - einen einzelnen User,
// - einen einzelnen Post,
// - ein Array aller User.
//
// Verwende die vorgegebenen URLs und Type Guards.
//
// Gib bei einem Aufruf den generischen Typparameter
// explizit an und lasse ihn bei den übrigen inferieren.
//
// Gib anschließend aus:
//
// - den Namen des Users,
// - den Titel des Posts,
// - die Anzahl der User im Array.
//
// Fange mögliche Fehler auf und übergib sie
// an handleApiError().




// 10.
// Implementiere folgende asynchrone Funktion:
//
// async function testNetworkError(): Promise<void>
//
// Rufe fetchData() mit networkErrorUrl und isUser auf.
//
// Fange den auftretenden Fehler auf und übergib ihn
// an handleApiError().
//
// Beobachte den aufgefangenen NetworkError
// und dessen ursprüngliche cause.




// 11.
// Implementiere folgende asynchrone Funktion:
//
// async function testHttpError(): Promise<void>
//
// Versuche, mithilfe von fetchData() einen nicht
// existierenden User zu laden.
//
// Verwende invalidUserUrl und isUser.
//
// Fange den auftretenden Fehler auf und übergib ihn
// an handleApiError().
//
// Überprüfe, ob die entsprechende Meldung für
// HTTP 404 ausgegeben wird.




// 12.
// Implementiere folgende zwei asynchrone Funktionen:
//
// async function testParseError(): Promise<void>
//
// async function testValidationError(): Promise<void>
//
// a) testParseError():
//
//    Rufe fetchData() mit invalidJsonUrl und isUser auf.
//
//    Fange den Fehler auf und übergib ihn an
//    handleApiError().
//
//    Überprüfe zusätzlich, ob es sich bei der cause
//    des ParseError um einen SyntaxError handelt.
//
// b) testValidationError():
//
//    Rufe fetchData() mit userUrl, aber absichtlich
//    mit dem Type Guard isPost auf.
//
//    Fange den Fehler auf und übergib ihn ebenfalls
//    an handleApiError().




// 13.
// Implementiere folgende zwei asynchrone Funktionen:
//
// async function returnError(): Promise<HttpError>
//
// async function throwError(): Promise<User>
//
// returnError() soll einen HttpError mit Statuscode 404
// als regulären Wert zurückgeben.
//
// throwError() soll einen HttpError mit Statuscode 404
// werfen.
//
// Implementiere anschließend:
//
// async function testReturnVsThrow(): Promise<void>
//
// Rufe darin beide Funktionen mit await auf.
//
// Verwende für beide Aufrufe separate try/catch-Blöcke.
//
// Gib sowohl den erfolgreichen Rückgabewert als auch
// den aufgefangenen Fehler aus.
//
// Beobachte den Unterschied zwischen return und throw.




// 14.
// Implementiere folgende asynchrone Funktion:
//
// async function main(): Promise<void>
//
// Rufe folgende Testfunktionen sequenziell auf:
//
// - upperFunction()
// - testSuccessfulRequests()
// - testNetworkError()
// - testHttpError()
// - testParseError()
// - testValidationError()
// - testReturnVsThrow()
//
// Gib vor jedem Test eine passende Überschrift aus.
//
// Stelle sicher, dass alle Tests durchgeführt werden,
// obwohl bei einigen absichtlich Fehler entstehen.
//
// Rufe main() am Ende auf und behandle mögliche
// unbehandelte Rejections ihres eigenen Promises.