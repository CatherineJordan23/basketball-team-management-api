
// Import all three database models.
const Team = require('./Team');
const Player = require('./Player');
const Game = require('./Game');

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

// Export all models so other files can use them.
module.exports = {
    Team,
    Player,
    Game
};
