// 1. Warum müssen URLs in realen Anwendungen dynamisch
// erstellt werden? Erkläre dies anhand unseres Beispiels
// mit den Posts eines angemeldeten Users.

// Antwort:

// Antwort:




// 2. Erkläre den Unterschied zwischen Path Parameters und
// Query Parameters anhand folgender URLs.
/*
/posts/3
/posts?userId=3
/users/3/posts
/users/3/posts?_limit=5
*/

// Antwort:

// Antwort:




// 3. Welche Bedeutung haben die Zeichen /, ?, = und &
// innerhalb einer URL? Erkläre insbesondere den Unterschied
// zwischen diesen beiden URLs.
/*
/users/userId=1
/users?userId=1
*/

// Antwort:

// Antwort:




// 4. Wofür verwenden wir URLSearchParams und wie erstellen
// wir damit einen Query String inklusive dynamischer Werte?

// Antwort:

// Antwort:




// 5. Erkläre das Verhalten von .set() und .append()
// anhand des folgenden Codes.
/*
const params = new URLSearchParams();

params.set("category", "sports");
params.set("category", "music");
params.append("category", "technology");

console.log(params.toString());
*/

// Antwort:

// Antwort:




// 6. Erkläre den Unterschied zwischen URL,
// URLSearchParams und encodeURIComponent().
// Wann verwenden wir welches Werkzeug?

// Antwort:

// Antwort:




// 7. Welche URLs entstehen bei den folgenden
// Konstruktoraufrufen und warum?
/*
new URL("/users", "https://api.example.com/v1/");

new URL("users", "https://api.example.com/v1/");

new URL("/users", "https://api.example.com/v1");

new URL("users", "https://api.example.com/v1");
*/

// Antwort:

// Antwort:




// 8. Erkläre den Zusammenhang zwischen der Klasse URL
// und der Klasse URLSearchParams anhand dieses Codes.
/*
const url = new URL("/posts", BASE_URL);

url.searchParams.set("userId", "3");
url.searchParams.set("_limit", "5");

console.log(url.toString());
*/

// Antwort:

// Antwort:




// 9. Warum verwenden wir bei der folgenden Implementierung
// einen Default Parameter und die Überprüfung auf undefined?
/*
function buildPostsUrl(
    filters: PostFilters = {}
): string {

    const url = new URL("/posts", BASE_URL);

    if (filters.limit !== undefined) {
        url.searchParams.set(
            "_limit",
            String(filters.limit)
        );
    }

    return url.toString();
}
*/

// Antwort:

// Antwort:




// 10. Erkläre die jeweiligen Verantwortlichkeiten und
// das Zusammenspiel unserer folgenden Funktionen:
//
// - main()
// - loadPosts()
// - buildPostsUrl()
// - fetchData<T>()
// - isPostArray()
// - isPost()
// - handleApiError()

// Antwort:

// Antwort: