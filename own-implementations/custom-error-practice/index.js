class ApiRateLimitError extends Error {
    userId;
    requestesUsed;
    requestsLimit;
    constructor(message, userId, requestesUsed, requestsLimit) {
        super(message);
        this.userId = userId;
        this.requestesUsed = requestesUsed;
        this.requestsLimit = requestsLimit;
        this.name = "MonthlyPlannedPostLimitError";
    }
}
function checkApiRateLimit(userId, requestsUsed, requestsLimit) {
    if (requestsLimit <= requestsUsed) {
        throw new ApiRateLimitError();
    }
}
export {};
//# sourceMappingURL=index.js.map