const { Issue, ActionLog } = require('../models');

class IssueController {
  /**
   * @desc Get a list of all issues
   * @route GET /api/issues
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async list(req, res) {
    try {
      // Find all issues and include their assignee and logs
      const issues = await Issue.findAll({
        include: ['assignee', { model: ActionLog, as: 'logs' }]
      });
      res.json(issues);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Get a single issue by its ID
   * @route GET /api/issues/:id
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async get(req, res) {
    try {
      // Find a single issue by primary key, including assignee and logs
      const issue = await Issue.findByPk(req.params.id, {
        include: ['assignee', { model: ActionLog, as: 'logs' }]
      });
      if (!issue) return res.status(404).json({ error: 'Issue not found' });
      res.json(issue);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Helper function to validate issue input data
   * @param {string} title - The title of the issue
   * @param {string} description - The description of the issue
   * @param {string} tags - Comma-separated list of tags
   * @returns {Array} - An array of error messages, empty if valid
   */
  _validateIssueInput(title, description, tags) {
    const errors = [];
    if (!title || title.length > 100 || /[<>#]/.test(title)) {
      errors.push('Title is required, max 100 chars, and cannot contain <, >, #.');
    }
    if (!description || description.length > 1000) {
      errors.push('Description is required and must be max 1000 characters.');
    }
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim());
      if (tagArray.length > 5 || tagArray.some(t => /[^a-zA-Z0-9 ]/.test(t))) {
        errors.push('Tags must be alphanumeric, max 5 tags allowed.');
      }
    }
    return errors;
  }

  /**
   * @desc Create a new issue
   * @route POST /api/issues
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async create(req, res) {
    try {
      const { title, description, tags, assigneeId } = req.body;

      // Validate input before proceeding
      const errors = this._validateIssueInput(title, description, tags);
      if (errors.length) return res.status(400).json({ errors });

      // Create the new issue
      const issue = await Issue.create({ title, description, tags, assigneeId });
      res.status(201).json(issue);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Update an existing issue
   * @route PUT /api/issues/:id
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async update(req, res) {
    try {
      const issue = await Issue.findByPk(req.params.id);
      if (!issue) return res.status(404).json({ error: 'Issue not found' });

      const { title, description, tags, status, assigneeId, RCA, comment } = req.body;

      // Validate the status transition
      const allowedStatuses = ['open', 'assigned', 'completed', 'rejected'];
      if (status && !allowedStatuses.includes(status))
        return res.status(400).json({ error: 'Invalid status' });

      // Enforce business rule: only assignee can complete/reject
      if (['completed', 'rejected'].includes(status) && req.user.id !== issue.assigneeId) {
        return res.status(403).json({ error: 'Only the assignee can complete or reject an issue.' });
      }

      // Enforce business rule: RCA is required for completion/rejection
      if (['completed', 'rejected'].includes(status) && !RCA) {
        return res.status(400).json({ error: 'RCA is required when completing or rejecting an issue.' });
      }

      // Update the issue fields
      await issue.update({ title, description, tags, status, assigneeId });

      // Automatically create an action log for the update
      if (status || comment) {
        await ActionLog.create({
          issueId: issue.id,
          agentId: req.user.id,
          message: comment || `Status changed to ${status}`,
          statusChange: status,
          RCA: RCA || null
        });
      }

      res.json(issue);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // Delete issue
  async delete(req, res) {
    try {
      const issue = await Issue.findByPk(req.params.id);
      if (!issue) return res.status(404).json({ error: 'Issue not found' });
      await issue.destroy();
      res.json({ message: 'Issue deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new IssueController();
