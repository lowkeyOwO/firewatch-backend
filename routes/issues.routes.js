const express = require('express');
const router = express.Router();
const { verifyJWT } = require('../middleware/auth.middleware');
const issueController = require('../controllers/issue.controller');

/**
 * @desc Routes for managing issues.
 * All routes in this file are prefixed with /api/issues
 */

// @route   GET /
// @desc    Get a list of all issues
// @access  Private
router.get('/', verifyJWT, (req, res) => issueController.list(req, res));

// @route   GET /:id
// @desc    Get a single issue by its ID
// @access  Private
router.get('/:id', verifyJWT, (req, res) => issueController.get(req, res));

// @route   POST /
// @desc    Create a new issue
// @access  Private
router.post('/', verifyJWT, (req, res) => issueController.create(req, res));

// @route   PUT /:id
// @desc    Update an existing issue
// @access  Private
router.put('/:id', verifyJWT, (req, res) => issueController.update(req, res));

// @route   DELETE /:id
// @desc    Delete an issue
// @access  Private (typically admin only, but depends on requirements)
router.delete('/:id', verifyJWT, (req, res) => issueController.delete(req, res));

module.exports = router;
