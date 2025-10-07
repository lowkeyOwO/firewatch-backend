const { ActionLog, Issue } = require('../models');

class ActionLogController {
  /**
   * @desc Create a new action log manually
   * @route POST /api/action-logs
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async create(req, res) {
    try {
      const { issueId, message, statusChange, RCA } = req.body;

      // Ensure the issue exists before creating a log for it
      const issue = await Issue.findByPk(issueId);
      if (!issue) return res.status(404).json({ error: 'Issue not found' });

      // Authorization: Only allow the assigned agent to mark an issue as 'completed' or 'rejected'
      if (['completed', 'rejected'].includes(statusChange) && req.user.id !== issue.assigneeId) {
        return res.status(403).json({ error: 'Only assignee can mark completed/rejected' });
      }

      // Create the action log entry
      const log = await ActionLog.create({
        issueId,
        agentId: req.user.id, // Agent performing the action
        message,
        statusChange: statusChange || null, // Optional status change
        RCA: RCA || null // Optional Root Cause Analysis
      });

      res.status(201).json(log);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Get all action logs for a specific issue
   * @route GET /api/action-logs/issue/:id
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async getByIssue(req, res) {
    try {
      // Find all logs associated with the given issue ID
      const logs = await ActionLog.findAll({
        where: { issueId: req.params.id },
        order: [['createdAt', 'ASC']] // Order logs chronologically
      });
      res.json(logs);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Get all action logs (for admin/dashboard purposes)
   * @route GET /api/action-logs
   * @access Private (Admin)
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async listAll(req, res) {
    try {
      // Retrieve all logs from the database
      const logs = await ActionLog.findAll({ order: [['createdAt', 'ASC']] });
      res.json(logs);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new ActionLogController();
