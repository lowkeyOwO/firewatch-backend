const { Agent } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AgentController {
  /**
   * @desc List all agents
   * @route GET /api/agents
   * @access Private (Admin)
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async list(req, res) {
    try {
      // Ensure only admin can list all agents
      if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
      // Find all agents, excluding their passwords
      const agents = await Agent.findAll({ attributes: ['id', 'name', 'email', 'role'] });
      res.json(agents);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Get a specific agent's details
   * @route GET /api/agents/:id
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async get(req, res) {
    try {
      // Find agent by primary key, excluding password
      const agent = await Agent.findByPk(req.params.id, { attributes: ['id', 'name', 'email', 'role'] });
      if (!agent) return res.status(404).json({ error: 'Agent not found' });
      res.json(agent);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Create a new agent
   * @route POST /api/agents
   * @access Private (Admin)
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async create(req, res) {
    try {
      // Ensure only admin can create agents
      if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
      const { name, email, password, role } = req.body;
      // Hash the password before saving
      const hash = await bcrypt.hash(password, 10);
      // Create the new agent
      const agent = await Agent.create({ name, email, password: hash, role: role || 'agent' });
      // Return the new agent's data (excluding password)
      res.status(201).json({ id: agent.id, name: agent.name, email: agent.email, role: agent.role });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Update an existing agent
   * @route PUT /api/agents/:id
   * @access Private (Admin)
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async update(req, res) {
    try {
      // Ensure only admin can update agents
      if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
      const agent = await Agent.findByPk(req.params.id);
      if (!agent) return res.status(404).json({ error: 'Agent not found' });

      const { name, email, password, role } = req.body;
      // If a new password is provided, hash it
      if (password) agent.password = await bcrypt.hash(password, 10);
      // Update other fields if provided
      if (name) agent.name = name;
      if (email) agent.email = email;
      if (role) agent.role = role;

      await agent.save();
      // Return updated agent data (excluding password)
      res.json({ id: agent.id, name: agent.name, email: agent.email, role: agent.role });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Delete an agent
   * @route DELETE /api/agents/:id
   * @access Private (Admin)
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async delete(req, res) {
    try {
      // Ensure only admin can delete agents
      if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
      const agent = await Agent.findByPk(req.params.id);
      if (!agent) return res.status(404).json({ error: 'Agent not found' });
      // Delete the agent from the database
      await agent.destroy();
      res.json({ message: 'Agent deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new AgentController();
