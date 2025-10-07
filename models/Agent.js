const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * @desc The Agent model represents a user of the system, who can be an 'agent' or an 'admin'.
 * Agents are responsible for handling issues.
 *
 * @property {number} id - The unique identifier for the agent.
 * @property {string} name - The name of the agent.
 * @property {string} email - The agent's email, used for login. Must be unique.
 * @property {string} password - The hashed password for the agent.
 * @property {string} role - The role of the agent, either 'admin' or 'agent'.
 * @property {Date} createdAt - The timestamp when the agent was created.
 * @property {Date} updatedAt - The timestamp when the agent was last updated.
 */
const Agent = sequelize.define('Agent', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true // Ensures the email format is valid
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('admin', 'agent'),
    defaultValue: 'agent'
  }
}, {
  timestamps: true
});

module.exports = Agent;
