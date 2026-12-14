// Import Express.
const express = require('express');

// Import the database connection.
const sequelize = require('./database/database');

// Import all database models and relationships.
require('./database/models');

// Import API routes.
const teamRoutes = require('./routes/teamRoutes');
const playerRoutes = require('./routes/playerRoutes');
const gameRoutes = require('./routes/gameRoutes');

// Import middleware.
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Create the Express application.
const app = express();

// Load environment variables.
require('dotenv').config();

// Middleware to read JSON request bodies.
app.use(express.json());

// Use the request logger.
app.use(logger);

// Connect the API routes.
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/games', gameRoutes);

// Basic home route to check if the API is running.
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Basketball Team Management API is running!'
    });
});

// Check the database connection.
app.get('/api/health', async (req, res, next) => {
    try {
        await sequelize.authenticate();

        res.status(200).json({
            message: 'API and database are working correctly.'
        });
    } catch (error) {
        next(error);
    }
});

// Global error-handling middleware.
app.use(errorHandler);

// Start the server when this file is run directly.
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    sequelize.authenticate()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running at http://localhost:${PORT}`);
            });
        })
        .catch((error) => {
            console.error('Unable to connect to the database:', error.message);
            process.exit(1);
        });
}

// Export the app for automated testing.
module.exports = app;
