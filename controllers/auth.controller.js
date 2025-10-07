const { Agent } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthController {
  /**
   * @desc Authenticate agent and get token
   * @route POST /api/auth/login
   * @access Public
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async login(req, res) {
    try {
      const { email, password } = req.body;
      // Find agent by email
      const agent = await Agent.findOne({ where: { email } });

      if (!agent) return res.status(404).json({ error: 'User not found' });

      // Compare provided password with stored hash
      const match = await bcrypt.compare(password, agent.password);
      if (!match) return res.status(401).json({ error: 'Invalid password' });

      // Generate JWT for authenticated user
      const token = jwt.sign(
        { id: agent.id, name: agent.name, role: agent.role },
        process.env.JWT_SECRET || 'demo_secret',
        { expiresIn: '8h' } // Token expires in 8 hours
      );

      res.json({ token });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * @desc Register a new agent
   * @route POST /api/auth/register
   * @access Public
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async register(req, res) {
    try {
      const { name, email, password, role } = req.body;

      // Hash the password before storing
      const hash = await bcrypt.hash(password, 10);
      // Create a new agent record
      const agent = await Agent.create({ name, email, password: hash, role: role || 'agent' });

      // Return the newly created agent's details (excluding password)
      res.status(201).json({ id: agent.id, name: agent.name, email: agent.email, role: agent.role });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new AuthController();
