
const express = require('express');

// Import the Player and Team models.
const { Player, Team } = require('../database/models');

// Create an Express router.
const router = express.Router();

// GET: Retrieve all players.
router.get('/', async (req, res, next) => {
    try {
        const players = await Player.findAll({
            include: [{ model: Team }]
        });

        res.status(200).json(players);
    } catch (error) {
        next(error);
    }
});

// GET: Retrieve one player by ID.
router.get('/:id', async (req, res, next) => {
    try {
        const player = await Player.findByPk(req.params.id, {
            include: [{ model: Team }]
        });

        if (!player) {
            return res.status(404).json({
                message: 'Player not found.'
            });
        }

        res.status(200).json(player);
    } catch (error) {
        next(error);
    }
});

// POST: Create a new player.
router.post('/', async (req, res, next) => {
    try {
        const {
            firstName,
            lastName,
            jerseyNumber,
            position,
            height,
            teamId
        } = req.body;

        // Make sure the team exists.
        const team = await Team.findByPk(teamId);

        if (!team) {
            return res.status(400).json({
                message: 'The selected team does not exist.'
            });
        }

        const player = await Player.create({
            firstName,
            lastName,
            jerseyNumber,
            position,
            height,
            teamId
        });

        res.status(201).json({
            message: 'Player created successfully.',
            player
        });
    } catch (error) {
        next(error);
    }
});

// PUT: Update an existing player.
router.put('/:id', async (req, res, next) => {
    try {
        const player = await Player.findByPk(req.params.id);

        if (!player) {
            return res.status(404).json({
                message: 'Player not found.'
            });
        }

        const {
            firstName,
            lastName,
            jerseyNumber,
            position,
            height,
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

        await player.update({
            firstName,
            lastName,
            jerseyNumber,
            position,
            height,
            teamId
        });

        res.status(200).json({
            message: 'Player updated successfully.',
            player
        });
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove a player.
router.delete('/:id', async (req, res, next) => {
    try {
        const player = await Player.findByPk(req.params.id);

        if (!player) {
            return res.status(404).json({
                message: 'Player not found.'
            });
        }

        await player.destroy();

        res.status(200).json({
            message: 'Player deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
});

// Export the router.
module.exports = router;
