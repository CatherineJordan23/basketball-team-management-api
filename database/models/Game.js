
// Import Sequelize data types and database connection.
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

// Define the Game model.
const Game = sequelize.define('Game', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    opponent: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    gameDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pointsScored: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },
    pointsAllowed: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },
    teamId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

// Export the Game model.
module.exports = Game;
