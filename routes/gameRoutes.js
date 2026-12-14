
const express = require('express');

// Import the Game and Team models.
const { Game, Team } = require('../database/models');

// Create an Express router.
const router = express.Router();

// GET: Retrieve all games.
router.get('/', async (req, res, next) => {
    try {
        const games = await Game.findAll({
            include: [{ model: Team }]
        });

        res.status(200).json(games);
    } catch (error) {
        next(error);
    }
});

// GET: Retrieve one game by ID.
router.get('/:id', async (req, res, next) => {
    try {
        const game = await Game.findByPk(req.params.id, {
            include: [{ model: Team }]
        });

        if (!game) {
            return res.status(404).json({
                message: 'Game not found.'
            });
        }

        res.status(200).json(game);
    } catch (error) {
        next(error);
    }
});

// POST: Create a new game.
router.post('/', async (req, res, next) => {
    try {
        const {
            opponent,
            gameDate,
            location,
            pointsScored,
            pointsAllowed,
            teamId
        } = req.body;

        // Make sure the team exists.
        const team = await Team.findByPk(teamId);

        if (!team) {
            return res.status(400).json({
                message: 'The selected team does not exist.'
            });
        }

        const game = await Game.create({
            opponent,
            gameDate,
            location,
            pointsScored,
            pointsAllowed,
            teamId
        });

        res.status(201).json({
            message: 'Game created successfully.',
            game
        });
    } catch (error) {
        next(error);
    }
});

// PUT: Update an existing game.
router.put('/:id', async (req, res, next) => {
    try {
        const game = await Game.findByPk(req.params.id);

        if (!game) {
            return res.status(404).json({
                message: 'Game not found.'
            });
        }

        const {
            opponent,
            gameDate,
            location,
            pointsScored,
            pointsAllowed,
            teamId
        } = req.body;

        // If a new team ID is provided, make sure that team exists.
        if (teamId !== undefined) {
            const team = await Team.findByPk(teamId);

            if (!team) {
                return res.status(400).json({
                    message: 'The selected team does not exist.'
                });
            }
        }

        await game.update({
            opponent,
            gameDate,
            location,
            pointsScored,
            pointsAllowed,
            teamId
        });

        res.status(200).json({
            message: 'Game updated successfully.',
            game
        });
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove a game.
router.delete('/:id', async (req, res, next) => {
    try {
        const game = await Game.findByPk(req.params.id);

        if (!game) {
            return res.status(404).json({
                message: 'Game not found.'
            });
        }

        await game.destroy();

        res.status(200).json({
            message: 'Game deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
});

// Export the router.
module.exports = router;
