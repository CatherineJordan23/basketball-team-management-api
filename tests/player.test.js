
// Set the environment to test before importing the application.
process.env.NODE_ENV = 'test';

// Import the required testing tools.
const request = require('supertest');
const app = require('../server');
const sequelize = require('../database/database');
const { Team, Player } = require('../database/models');

// Sample team required for player relationships.
const sampleTeam = {
    teamName: 'Player Test Team',
    coachName: 'Coach Smith',
    division: 'College',
    season: '2026-2027'
};

// Sample player for testing.
const samplePlayer = {
    firstName: 'Alex',
    lastName: 'Johnson',
    jerseyNumber: 15,
    position: 'Point Guard',
    height: "6'0"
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
    await Player.destroy({ where: {} });
});

// Close the database after testing.
afterAll(async () => {
    await sequelize.close();
});

// Test the Player API endpoints.
describe('Player API Tests', () => {

    // Test creating a player.
    test('POST /api/players should create a player', async () => {
        const response = await request(app)
            .post('/api/players')
            .send({
                ...samplePlayer,
                teamId: team.id
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.player.firstName).toBe('Alex');
    });

    // Test retrieving all players.
    test('GET /api/players should retrieve all players', async () => {
        await Player.create({
            ...samplePlayer,
            teamId: team.id
        });

        const response = await request(app)
            .get('/api/players');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test retrieving one player.
    test('GET /api/players/:id should retrieve one player', async () => {
        const player = await Player.create({
            ...samplePlayer,
            teamId: team.id
        });

        const response = await request(app)
            .get(`/api/players/${player.id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.firstName).toBe('Alex');
    });

    // Test updating a player.
    test('PUT /api/players/:id should update a player', async () => {
        const player = await Player.create({
            ...samplePlayer,
            teamId: team.id
        });

        const response = await request(app)
            .put(`/api/players/${player.id}`)
            .send({
                ...samplePlayer,
                position: 'Shooting Guard',
                teamId: team.id
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.player.position).toBe('Shooting Guard');
    });

    // Test deleting a player.
    test('DELETE /api/players/:id should delete a player', async () => {
        const player = await Player.create({
            ...samplePlayer,
            teamId: team.id
        });

        const response = await request(app)
            .delete(`/api/players/${player.id}`);

        expect(response.statusCode).toBe(200);
    });

    // Test invalid player data.
    test('POST /api/players should reject an invalid jersey number', async () => {
        const response = await request(app)
            .post('/api/players')
            .send({
                ...samplePlayer,
                jerseyNumber: 150,
                teamId: team.id
            });

        expect(response.statusCode).toBe(400);
    });

    // Test an invalid team reference.
    test('POST /api/players should reject a nonexistent team', async () => {
        const response = await request(app)
            .post('/api/players')
            .send({
                ...samplePlayer,
                teamId: 9999
            });

        expect(response.statusCode).toBe(400);
    });
});
