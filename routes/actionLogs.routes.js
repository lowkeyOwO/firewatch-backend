const express = require('express');
const router = express.Router();
const { verifyJWT } = require('../middleware/auth.middleware');
const actionLogController = require('../controllers/actionLog.controller');

/**
 * @desc Routes for managing action logs.
 * All routes in this file are prefixed with /api/action-logs
 */

// @route   POST /
// @desc    Create a new action log for an issue
// @access  Private
router.post('/', verifyJWT, (req, res) => actionLogController.create(req, res));

// @route   GET /issue/:id
// @desc    Get all action logs for a specific issue
// @access  Private
router.get('/issue/:id', verifyJWT, (req, res) => actionLogController.getByIssue(req, res));

// @route   GET /
// @desc    Get all action logs (primarily for admin use)
// @access  Private
router.get('/', verifyJWT, (req, res) => actionLogController.listAll(req, res));

module.exports = router;
