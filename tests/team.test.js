
 // Set the environment to test before importing the application.
process.env.NODE_ENV = 'test';

// Import the required testing tools.
const request = require('supertest');
const app = require('../server');
const sequelize = require('../database/database');
const { Team } = require('../database/models');

// Create a sample team for testing.
const sampleTeam = {
    teamName: 'Test Basketball Team',
    coachName: 'Coach Johnson',
    division: 'College',
    season: '2026-2027'
};

// Prepare the database before running tests.
beforeAll(async () => {
    await sequelize.sync({ force: true });
});

// Close the database after all tests finish.
afterAll(async () => {
    await sequelize.close();
});

// Test the Team API endpoints.
describe('Team API Tests', () => {

    // Test creating a team.
    test('POST /api/teams should create a team', async () => {
        const response = await request(app)
            .post('/api/teams')
            .send(sampleTeam);

        expect(response.statusCode).toBe(201);
        expect(response.body.team.teamName).toBe(sampleTeam.teamName);
    });

    // Test retrieving all teams.
    test('GET /api/teams should retrieve all teams', async () => {
        await Team.create(sampleTeam);

        const response = await request(app)
            .get('/api/teams');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    // Test retrieving one team.
    test('GET /api/teams/:id should retrieve one team', async () => {
        const team = await Team.create(sampleTeam);

        const response = await request(app)
            .get(`/api/teams/${team.id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.teamName).toBe(sampleTeam.teamName);
    });

    // Test updating a team.
    test('PUT /api/teams/:id should update a team', async () => {
        const team = await Team.create(sampleTeam);

        const response = await request(app)
            .put(`/api/teams/${team.id}`)
            .send({
                ...sampleTeam,
                teamName: 'Updated Basketball Team'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.team.teamName).toBe('Updated Basketball Team');
    });

    // Test deleting a team.
    test('DELETE /api/teams/:id should delete a team', async () => {
        const team = await Team.create(sampleTeam);

        const response = await request(app)
            .delete(`/api/teams/${team.id}`);

        expect(response.statusCode).toBe(200);
    });

    // Test requesting a team that does not exist.
    test('GET /api/teams/:id should return 404 for a missing team', async () => {
        const response = await request(app)
            .get('/api/teams/9999');

        expect(response.statusCode).toBe(404);
    });
});
