
// Middleware that logs incoming API requests.
function logger(req, res, next) {
    console.log(`${req.method} ${req.url}`);

    next();
}

// Export the logger middleware.
module.exports = logger;
