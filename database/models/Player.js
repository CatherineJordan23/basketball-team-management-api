
// Import Sequelize data types and database connection.
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

// Define the Player model.
const Player = sequelize.define('Player', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    jerseyNumber: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 0,
            max: 99
        }
    },
    position: {
        type: DataTypes.ENUM('Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'),
        allowNull: false
    },
    height: {
        type: DataTypes.STRING,
        allowNull: false
    },
    teamId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

// Export the Player model.
module.exports = Player;
