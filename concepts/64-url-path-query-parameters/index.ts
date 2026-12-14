const BASE_URL = "https://jsonplaceholder.typicode.com";

type PostFilters = {
    userId?: number;
    limit?: number;
    sort?: "id" | "title";
    order?: "asc" | "desc";
};