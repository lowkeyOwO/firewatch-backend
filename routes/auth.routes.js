const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

/**
 * @desc Authentication routes for agent login and registration.
 * All routes in this file are prefixed with /api/auth
 */

// @route   POST /login
// @desc    Authenticate an agent and return a JWT token
// @access  Public
router.post('/login', (req, res) => authController.login(req, res));

// @route   POST /register
// @desc    Register a new agent
// @access  Public (or could be restricted to admin)
router.post('/register', (req, res) => authController.register(req, res));

module.exports = router;
