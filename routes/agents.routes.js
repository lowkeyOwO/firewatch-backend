const express = require('express');
const router = express.Router();
const { verifyJWT, isAdmin } = require('../middleware/auth.middleware');
const agentController = require('../controllers/agents.controller');

/**
 * @desc Routes for managing agents.
 * All routes in this file are prefixed with /api/agents
 */

// @route   GET /
// @desc    Get a list of all agents
// @access  Private (Admin)
router.get('/', verifyJWT, isAdmin, (req, res) => agentController.list(req, res));

// @route   GET /:id
// @desc    Get a single agent by ID
// @access  Private
router.get('/:id', verifyJWT, (req, res) => agentController.get(req, res));

// @route   POST /
// @desc    Create a new agent
// @access  Private (Admin)
router.post('/', verifyJWT, isAdmin, (req, res) => agentController.create(req, res));

// @route   PUT /:id
// @desc    Update an agent's details
// @access  Private (Admin)
router.put('/:id', verifyJWT, isAdmin, (req, res) => agentController.update(req, res));

// @route   DELETE /:id
// @desc    Delete an agent
// @access  Private (Admin)
router.delete('/:id', verifyJWT, isAdmin, (req, res) => agentController.delete(req, res));

module.exports = router;
