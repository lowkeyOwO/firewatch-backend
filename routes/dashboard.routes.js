const express = require('express');
const router = express.Router();
const { verifyJWT } = require('../middleware/auth.middleware');
const dashboardController = require('../controllers/dashboard.controller');

/**
 * @desc Routes for fetching dashboard data.
 * All routes in this file are prefixed with /api/dashboard
 */

// @route   GET /summary
// @desc    Get a summary of key metrics for the dashboard
// @access  Private
router.get('/summary', verifyJWT, (req, res) => dashboardController.summary(req, res));

module.exports = router;
