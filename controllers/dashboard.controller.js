const { Issue } = require('../models');
const { Sequelize } = require('sequelize');

class DashboardController {
  /**
   * @desc Get summary statistics for the dashboard
   * @route GET /api/dashboard/summary
   * @access Private
   * @param {object} req - Express request object
   * @param {object} res - Express response object
   */
  async summary(req, res) {
    try {
      // 1. Get total number of incidents
      const totalIncidents = await Issue.count();

      // 2. Get counts of incidents by status
      const statusCounts = await Issue.findAll({
        attributes: ['status', [Sequelize.fn('COUNT', Sequelize.col('status')), 'count']],
        group: ['status']
      });

      // 3. Get counts of incidents by tag
      // This implementation assumes tags are stored as a comma-separated string.
      // A more normalized schema would be better for performance.
      const tagCountsRaw = await Issue.findAll({
        attributes: ['tags']
      });

      // Process raw tag data to get counts for each tag
      const tagCounts = {};
      tagCountsRaw.forEach(issue => {
        if (issue.tags) {
          issue.tags.split(',').forEach(tag => {
            const t = tag.trim();
            if (!tagCounts[t]) tagCounts[t] = 0;
            tagCounts[t]++;
          });
        }
      });

      // 4. Get incident creation data over time (e.g., for a line chart)
      const incidentsOverTimeRaw = await Issue.findAll({
        attributes: [
          [Sequelize.fn('DATE', Sequelize.col('createdAt')), 'date'],
          [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
        ],
        group: ['date'],
        order: [['date', 'ASC']]
      });

      // Format the data for easier consumption by a charting library
      const incidentsOverTime = incidentsOverTimeRaw.map(r => ({
        date: r.get('date'),
        count: parseInt(r.get('count'))
      }));

      // Combine all stats into a single response object
      res.json({
        totalIncidents,
        statusCounts,
        tagCounts,
        incidentsOverTime
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new DashboardController();
