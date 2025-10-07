const sequelize = require('../config/database');
const Agent = require('./Agent');
const Issue = require('./Issue');
const ActionLog = require('./ActionLog');

/**
 * @desc This file defines the relationships between the Sequelize models.
 * It's a central place to manage how different parts of the database schema interact.
 */

// Agent ↔ Issue Relationship (One-to-Many)
// An Agent can be assigned to many Issues.
// An Issue belongs to one assigned Agent.
Agent.hasMany(Issue, {
  foreignKey: 'assigneeId',
  as: 'issuesAssigned' // An agent's assigned issues can be accessed via `agent.issuesAssigned`
});
Issue.belongsTo(Agent, {
  foreignKey: 'assigneeId',
  as: 'assignee' // The assigned agent for an issue can be accessed via `issue.assignee`
});

// Issue ↔ ActionLog Relationship (One-to-Many)
// An Issue can have many ActionLogs.
// An ActionLog belongs to one Issue.
Issue.hasMany(ActionLog, {
  foreignKey: 'issueId',
  as: 'logs' // An issue's logs can be accessed via `issue.logs`
});
ActionLog.belongsTo(Issue, {
  foreignKey: 'issueId'
});

// Agent ↔ ActionLog Relationship (One-to-Many)
// An Agent can create many ActionLogs.
// An ActionLog is created by one Agent.
Agent.hasMany(ActionLog, {
  foreignKey: 'agentId',
  as: 'logsMade' // An agent's created logs can be accessed via `agent.logsMade`
});
ActionLog.belongsTo(Agent, {
  foreignKey: 'agentId'
});

// Export all models and the sequelize instance
module.exports = {
  sequelize,
  Agent,
  Issue,
  ActionLog
};
