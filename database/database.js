
// Import Sequelize and the path module.
const { Sequelize } = require('sequelize');
const path = require('path');

// Load environment variables from the root .env file.
require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

// Use a temporary in-memory database when running automated tests.
const databaseStorage = process.env.NODE_ENV === 'test'
    ? ':memory:'
    : path.resolve(__dirname, '..', process.env.DB_NAME || 'basketball.db');

// Create the SQLite database connection.
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: databaseStorage,
    logging: false
});

// Export the database connection.
module.exports = sequelize;

