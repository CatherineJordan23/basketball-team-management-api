
// Import the database connection.
const sequelize = require('./database');

// Import the three database models.
const Team = require('./models/Team');
const Player = require('./models/Player');
const Game = require('./models/Game');

// Set up the relationships between the models.
Team.hasMany(Player, { foreignKey: 'teamId', onDelete: 'CASCADE' });
Player.belongsTo(Team, { foreignKey: 'teamId' });

Team.hasMany(Game, { foreignKey: 'teamId', onDelete: 'CASCADE' });
Game.belongsTo(Team, { foreignKey: 'teamId' });

// Add sample basketball data to the database.
async function seedDatabase() {
    try {
        await sequelize.authenticate();

        console.log('Connected to the basketball database.');

        // Create the sample teams if they do not already exist.
        const [wolves] = await Team.findOrCreate({
            where: { teamName: 'Winston-Salem Wolves', season: '2026-2027' },
            defaults: {
                coachName: 'Marcus Johnson',
                division: 'Eastern',
                season: '2026-2027'
            }
        });

        const [falcons] = await Team.findOrCreate({
            where: { teamName: 'Charlotte Falcons', season: '2026-2027' },
            defaults: {
                coachName: 'David Williams',
                division: 'Western',
                season: '2026-2027'
            }
        });

        // Create sample players for the Wolves.
        const wolvesPlayers = [
            { firstName: 'James', lastName: 'Carter', jerseyNumber: 1, position: 'Point Guard', height: "6'1\"" },
            { firstName: 'Michael', lastName: 'Brown', jerseyNumber: 12, position: 'Shooting Guard', height: "6'4\"" },
            { firstName: 'Daniel', lastName: 'Smith', jerseyNumber: 23, position: 'Center', height: "6'10\"" }
        ];

        for (const player of wolvesPlayers) {
            await Player.findOrCreate({
                where: {
                    firstName: player.firstName,
                    lastName: player.lastName,
                    teamId: wolves.id
                },
                defaults: { ...player, teamId: wolves.id }
            });
        }

        // Create sample players for the Falcons.
        const falconsPlayers = [
            { firstName: 'Chris', lastName: 'Davis', jerseyNumber: 3, position: 'Point Guard', height: "6'2\"" },
            { firstName: 'Anthony', lastName: 'Wilson', jerseyNumber: 15, position: 'Power Forward', height: "6'8\"" },
            { firstName: 'Robert', lastName: 'Taylor', jerseyNumber: 30, position: 'Small Forward', height: "6'6\"" }
        ];

        for (const player of falconsPlayers) {
            await Player.findOrCreate({
                where: {
                    firstName: player.firstName,
                    lastName: player.lastName,
                    teamId: falcons.id
                },
                defaults: { ...player, teamId: falcons.id }
            });
        }

        // Create sample games for the Wolves.
        await Game.findOrCreate({
            where: {
                opponent: 'Greensboro Tigers',
                teamId: wolves.id
            },
            defaults: {
                opponent: 'Greensboro Tigers',
                gameDate: '2027-01-15T19:00:00',
                location: 'Winston-Salem',
                pointsScored: 78,
                pointsAllowed: 72,
                teamId: wolves.id
            }
        });

        // Create sample games for the Falcons.
        await Game.findOrCreate({
            where: {
                opponent: 'Raleigh Hawks',
                teamId: falcons.id
            },
            defaults: {
                opponent: 'Raleigh Hawks',
                gameDate: '2027-01-20T19:00:00',
                location: 'Charlotte',
                pointsScored: 85,
                pointsAllowed: 80,
                teamId: falcons.id
            }
        });

        console.log('Sample basketball data added successfully.');
    } catch (error) {
        console.error('Database seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

// Run the database seeding function.
seedDatabase();
