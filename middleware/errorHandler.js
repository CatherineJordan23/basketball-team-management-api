
// Global error-handling middleware.
function errorHandler(error, req, res, next) {
    console.error(error);

    // Handle invalid data sent to the database.
    if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
            message: 'Validation error.',
            errors: error.errors.map(item => item.message)
        });
    }

    // Handle database constraint errors.
    if (error.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            message: 'Invalid team reference.'
        });
    }

    // Handle unexpected server errors.
    res.status(500).json({
        message: 'Internal server error.'
    });
}

// Export the error handler.
module.exports = errorHandler;
