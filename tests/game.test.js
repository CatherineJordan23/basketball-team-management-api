
// Set the environment to test before importing the application.
process.env.NODE_ENV = 'test';

// Import the required testing tools.
const request = require('supertest');
const app = require('../server');
const sequelize = require('../database/database');
const { Team, Game } = require('../database/models');

// Sample team required for game relationships.
const sampleTeam = {
    teamName: 'Game Test Team',
    coachName: 'Coach Davis',
    division: 'College',
    season: '2026-2027'
};

// Sample game for testing.
const sampleGame = {
    opponent: 'Test Basketball Opponent',
    gameDate: '2027-01-15T19:00:00.000Z',
    location: 'Test Basketball Gym',
    pointsScored: 0,
    pointsAllowed: 0
};

// Store the test team.
let team;

// Create the database tables and sample team.
beforeAll(async () => {
    await sequelize.sync({ force: true });
    team = await Team.create(sampleTeam);
});

// Clean the database before each test.
beforeEach(async () => {
    await Game.destroy({ where: {} });
});

// Close the database after testing.
afterAll(async () => {
    await sequelize.close();
});

// Test the Game API endpoints.
describe('Game API Tests', () => {

    // Test creating a game.
    test('POST /api/games should create a game', async () => {
        const response = await request(app)
            .post('/api/games')
            .send({
                ...sampleGame,
                teamId: team.id
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.game.opponent).toBe(sampleGame.opponent);
    });

    // Test retrieving all games.
    test('GET /api/games should retrieve all games', async () => {
        await Game.create({
            ...sampleGame,
            teamId: team.id
        });

        const response = await request(app)
            .get('/api/games');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test retrieving one game.
    test('GET /api/games/:id should retrieve one game', async () => {
        const game = await Game.create({
            ...sampleGame,
            teamId: team.id
        });

        const response = await request(app)
            .get(`/api/games/${game.id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.opponent).toBe(sampleGame.opponent);
    });

    // Test updating a game.
    test('PUT /api/games/:id should update a game', async () => {
        const game = await Game.create({
            ...sampleGame,
            teamId: team.id
        });

        const response = await request(app)
            .put(`/api/games/${game.id}`)
            .send({
                ...sampleGame,
                location: 'Updated Basketball Gym',
                teamId: team.id
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.game.location).toBe('Updated Basketball Gym');
    });

    // Test deleting a game.
    test('DELETE /api/games/:id should delete a game', async () => {
        const game = await Game.create({
            ...sampleGame,
            teamId: team.id
        });

        const response = await request(app)
            .delete(`/api/games/${game.id}`);

        expect(response.statusCode).toBe(200);
    });

    // Test requesting a game that does not exist.
    test('GET /api/games/:id should return 404 for a missing game', async () => {
        const response = await request(app)
            .get('/api/games/9999');

        expect(response.statusCode).toBe(404);
    });

    // Test an invalid team reference.
    test('POST /api/games should reject a nonexistent team', async () => {
        const response = await request(app)
            .post('/api/games')
            .send({
                ...sampleGame,
                teamId: 9999
            });

        expect(response.statusCode).toBe(400);
    });
});
