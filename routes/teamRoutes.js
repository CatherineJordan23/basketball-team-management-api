
const express = require('express');

// Import the Team model.
const { Team } = require('../database/models');

// Create an Express router.
const router = express.Router();

// GET: Retrieve all teams.
router.get('/', async (req, res, next) => {
    try {
        const teams = await Team.findAll();

        res.status(200).json(teams);
    } catch (error) {
        next(error);
    }
});

// GET: Retrieve one team by ID.
router.get('/:id', async (req, res, next) => {
    try {
        const team = await Team.findByPk(req.params.id);

        if (!team) {
            return res.status(404).json({
                message: 'Team not found.'
            });
        }

        res.status(200).json(team);
    } catch (error) {
        next(error);
    }
});

// POST: Create a new team.
router.post('/', async (req, res, next) => {
    try {
        const { teamName, coachName, division, season } = req.body;

        const team = await Team.create({
            teamName,
            coachName,
            division,
            season
        });

        res.status(201).json({
            message: 'Team created successfully.',
            team
        });
    } catch (error) {
        next(error);
    }
});

// PUT: Update an existing team.
router.put('/:id', async (req, res, next) => {
    try {
        const team = await Team.findByPk(req.params.id);

        if (!team) {
            return res.status(404).json({
                message: 'Team not found.'
            });
        }

        const { teamName, coachName, division, season } = req.body;

        await team.update({
            teamName,
            coachName,
            division,
            season
        });

        res.status(200).json({
            message: 'Team updated successfully.',
            team
        });
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove a team.
router.delete('/:id', async (req, res, next) => {
    try {
        const team = await Team.findByPk(req.params.id);

        if (!team) {
            return res.status(404).json({
                message: 'Team not found.'
            });
        }

        await team.destroy();

        res.status(200).json({
            message: 'Team deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
});

// Export the router.
module.exports = router;
