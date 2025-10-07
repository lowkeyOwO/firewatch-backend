const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * @desc The Issue model represents a single reported issue or incident.
 * It contains details about the issue, its status, and who it is assigned to.
 *
 * @property {number} id - The unique identifier for the issue.
 * @property {string} title - A brief, descriptive title for the issue.
 * @property {string} description - A detailed description of the issue.
 * @property {string} status - The current status of the issue (e.g., 'open', 'assigned').
 * @property {number} assigneeId - The ID of the agent assigned to this issue.
 * @property {string} tags - A comma-separated string of tags for categorization.
 * @property {Date} createdAt - The timestamp when the issue was created.
 * @property {Date} updatedAt - The timestamp when the issue was last updated.
 */
const Issue = sequelize.define('Issue', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('open', 'assigned', 'completed', 'rejected'),
    defaultValue: 'open'
  },
  assigneeId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Agents', // This is a reference to another model
      key: 'id', // This is the column name of the referenced model
    }
  },
  tags: {
    type: DataTypes.STRING, // Storing as a comma-separated string
    allowNull: true
  }
}, {
  timestamps: true
});

module.exports = Issue;
