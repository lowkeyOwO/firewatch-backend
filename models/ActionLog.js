const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * @desc The ActionLog model represents a log of actions taken on an issue.
 * It is used to track the history of an issue, including status changes,
 * comments, and root cause analysis (RCA).
 *
 * @property {number} id - The unique identifier for the action log.
 * @property {number} issueId - The ID of the issue this log belongs to.
 * @property {number} agentId - The ID of the agent who performed the action.
 * @property {string} message - A description of the action taken.
 * @property {string} statusChange - The new status of the issue, if changed.
 * @property {string} RCA - The root cause analysis, if provided.
 * @property {Date} createdAt - The timestamp when the log was created.
 * @property {Date} updatedAt - The timestamp when the log was last updated.
 */
const ActionLog = sequelize.define('ActionLog', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  issueId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Issues', // This is a reference to another model
      key: 'id', // This is the column name of the referenced model
    }
  },
  agentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Agents', // This is a reference to another model
      key: 'id', // This is the column name of the referenced model
    }
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  statusChange: {
    type: DataTypes.ENUM('open', 'assigned', 'completed', 'rejected'),
    allowNull: true
  },
  RCA: { // Root Cause Analysis
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  timestamps: true
});

module.exports = ActionLog;
