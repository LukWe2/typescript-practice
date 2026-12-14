// 1. Dynamische Path Parameters
//
// Implementiere folgende Funktionen:
//
// buildUserUrl(userId: number): string
//
// buildPostUrl(postId: number): string
//
// Die Funktionen sollen vollständige URLs zum Abrufen
// eines bestimmten Users bzw. Posts zurückgeben.
//
// Verwende dynamische Path Parameters.
//
// Teste beide Funktionen mit jeweils drei IDs.




// 2. URLSearchParams und deren Instanzmethoden
//
// Erzeuge ein URLSearchParams-Objekt.
//
// Füge folgende Query Parameters hinzu:
//
// userId=3
// _limit=5
//
// Ersetze anschließend die userId durch den Wert 7.
//
// Lies den Wert von userId aus, entferne _limit
// und überprüfe, ob _limit noch vorhanden ist.
//
// Gib die jeweiligen Ergebnisse und den vollständigen
// Query String aus.




// 3. Mehrere Werte unter demselben Key
//
// Erzeuge ein URLSearchParams-Objekt mit folgenden
// Query Parameters:
//
// category=sports
// category=music
// category=technology
//
// Lies anschließend den ersten Wert und alle Werte
// des Keys category aus.
//
// Gib auch den vollständigen Query String aus.
//
// Ersetze danach alle bisherigen Kategorien durch
// eine einzelne Kategorie "education" und gib
// den Query String erneut aus.




// 4. Query Parameters über den Konstruktor
//
// Erzeuge ein URLSearchParams-Objekt, indem du die
// folgenden Parameter direkt beim Konstruktoraufruf
// übergibst:
//
// userId=3
// _limit=5
// _sort=title
// _order=asc
//
// Erstelle daraus eine vollständige URL mit dem
// Pfad /posts und BASE_URL.
//
// Gib die vollständige URL aus.




// 5. URL Encoding bei Query Parameters
//
// Implementiere:
//
// buildSearchUrl(search: string): string
//
// Verwende URLSearchParams und den Pfad /search.
//
// Der Suchbegriff soll als Query Parameter q
// übergeben werden.
//
// Teste die Funktion mit:
//
// "Rock & Pop"
// "München"
// "C++ & TypeScript"
// "Hello World"
//
// Gib alle erzeugten URLs aus.
//
// Es müssen keine HTTP-Anfragen durchgeführt werden.




// 6. URL Encoding bei Path Parameters
//
// Implementiere:
//
// buildFileUrl(fileName: string): string
//
// Verwende den Pfad /files und füge den Dateinamen
// als korrekt codierten dynamischen Path Parameter hinzu.
//
// Teste die Funktion mit:
//
// "Meine Datei.pdf"
// "Fotos & Videos.jpg"
// "C++ Grundlagen.txt"
// "Urlaub/2026.jpg"
//
// Gib alle erzeugten URLs aus.




// 7. Pfadauflösung mit der Klasse URL
//
// Erzeuge vier verschiedene URL-Objekte.
//
// Verwende dafür folgende Base URLs:
//
// "https://api.example.com/v1/"
// "https://api.example.com/v1"
//
// Kombiniere beide jeweils mit:
//
// "/users"
// "users"
//
// Gib alle vier resultierenden URLs aus.




// 8. Kombination aus URL und URLSearchParams
//
// Implementiere:
//
// buildUserPostsUrl(
//     userId: number,
//     limit: number
// ): string
//
// Verwende die Klasse URL und deren Property
// searchParams.
//
// Die Funktion soll beispielsweise bei den Argumenten
// 3 und 5 folgende URL erzeugen:
//
// https://jsonplaceholder.typicode.com/users/3/posts?_limit=5
//
// Teste die Funktion mit drei unterschiedlichen
// Kombinationen aus userId und limit.




// 9. Die drei Möglichkeiten der URL-Erstellung
//
// Verwende folgende Ausgangsdaten:

const searchTerm = "Rock & Pop";
const searchLimit = 5;

// Erstelle eine URL für den Pfad /search mit den
// Query Parameters q und limit auf drei Arten:
//
// a) Manuell mit Template Literals und
//    encodeURIComponent()
//
// b) Mithilfe eines eigenständigen
//    URLSearchParams-Objekts
//
// c) Mithilfe der Klasse URL und ihrer
//    Property searchParams
//
// Gib alle drei URLs aus.




// 10. Dynamische optionale Query Parameters
//
// Implementiere:
//
// buildPostsUrl(filters: PostFilters): string
//
// Verwende die Klasse URL und unterstütze alle
// vier optionalen Properties von PostFilters.
//
// Füge nur die Query Parameters hinzu, für die
// entsprechende Werte angegeben wurden.
//
// Verwende folgende Zuordnung:
//
// Property    Query Parameter
// userId      userId
// limit       _limit
// sort        _sort
// order       _order
//
// Stelle sicher, dass auch limit: 0 zur URL
// hinzugefügt wird.
//
// Teste die Funktion mit:
//
// {}
//
// { userId: 3 }
//
// { limit: 5 }
//
// { limit: 0 }
//
// { sort: "title", order: "desc" }
//
// {
//     userId: 2,
//     limit: 4,
//     sort: "id",
//     order: "asc"
// }
//
// Gib alle erzeugten URLs aus.




// 11. Type Guard für Post-Arrays
//
// Implementiere:
//
// isPostArray(value: unknown): value is Post[]
//
// Verwende deinen bereits vorhandenen Type Guard isPost().
//
// Teste die Funktion mit:
//
// - Einem gültigen Post-Array.
// - Einem Array mit einem ungültigen Post.
// - Einem leeren Array.
// - Einem einzelnen Post.
//
// Gib die jeweiligen Ergebnisse aus.




// 12. Spezifische API-Funktionen implementieren
//
// Implementiere folgende asynchrone Funktionen:
//
// loadUser(userId: number): Promise<User>
//
// loadPost(postId: number): Promise<Post>
//
// loadPosts(filters: PostFilters = {}): Promise<Post[]>
//
// Verwende deine bereits implementierten Funktionen
// zur URL-Erstellung, die passenden Type Guards und
// deine generische fetchData<T>()-Funktion.
//
// Implementiere innerhalb dieser drei Funktionen
// keine erneute HTTP-Statusprüfung, JSON-Verarbeitung,
// Runtime-Validierung oder Fehlerkategorisierung.
//
// Ermögliche bei loadPosts() auch einen Aufruf
// ohne Argument.




// 13. Gesamte API-Anbindung testen
//
// Implementiere eine asynchrone main()-Funktion.
//
// Führe nacheinander folgende Anfragen durch:
//
// a) Lade den User mit der ID 3.
//
// b) Lade den Post mit der ID 7.
//
// c) Lade alle Posts.
//
// d) Lade alle Posts des Users mit der ID 2.
//
// e) Lade maximal fünf Posts des Users mit der ID 3.
//
// f) Lade fünf nach ID absteigend sortierte Posts.
//
// Verwende dafür ausschließlich deine spezifischen
// API-Funktionen loadUser(), loadPost() und loadPosts().
//
// Gib jeweils geeignete Informationen aus den
// erhaltenen Daten aus.
//
// Verwende handleApiError() zur Fehlerbehandlung.
//
// Rufe main() auf und behandle zusätzlich mögliche
// unbehandelte Rejections von main().




// 14. Eigenständige Feature-Implementation
//
// Stell dir vor, du entwickelst eine Social-Media-App.
//
// Nachdem sich ein User angemeldet hat, sollen ihm
// sein Name, seine E-Mail-Adresse und die Titel seiner
// fünf neuesten Posts angezeigt werden.
//
// Simuliere die Anmeldung durch folgende Variable:

const loggedInUserId = 4;

// Implementiere eine eigene asynchrone Funktion,
// die dieses Feature umsetzt.
//
// Verwende die ID als Funktionsparameter, damit
// das Feature für unterschiedliche User funktioniert.
//
// Für diese Übung betrachten wir Posts mit einer
// höheren ID als neuere Posts.
//
// Verwende möglichst deine bereits implementierten
// Funktionen wieder.
//
// Teste dein Feature mit mindestens zwei User-IDs.
//
// Achte auch auf eine angemessene Fehlerbehandlung.