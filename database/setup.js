
// Import the database connection.
const sequelize = require('./database');

// Import all three models.
const Team = require('./models/Team');
const Player = require('./models/Player');
const Game = require('./models/Game');

// A team can have multiple players.
Team.hasMany(Player, {
    foreignKey: 'teamId',
    onDelete: 'CASCADE'
});

Player.belongsTo(Team, {
    foreignKey: 'teamId'
});

// A team can have multiple games.
Team.hasMany(Game, {
    foreignKey: 'teamId',
    onDelete: 'CASCADE'
});

Game.belongsTo(Team, {
    foreignKey: 'teamId'
});

// Create the database tables.
async function setupDatabase() {
    try {
        await sequelize.authenticate();

        console.log('Database connection successful.');

        await sequelize.sync({ alter: true });

        console.log('Basketball database tables created successfully.');
    } catch (error) {
        console.error('Database setup failed:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

// Run the database setup.
setupDatabase();
