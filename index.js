const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const sequelize = require('./config/database');

// Create an Express application
const app = express();

// --- Middleware Setup ---

// Enable Cross-Origin Resource Sharing
app.use(cors());
// Set various HTTP headers for security
app.use(helmet());
// Parse incoming JSON requests
app.use(express.json());
// Log HTTP requests to the console in 'dev' format
app.use(morgan('dev'));


// --- Route Imports ---
const authRoutes = require('./routes/auth.routes');
const agentRoutes = require('./routes/agents.routes');
const issueRoutes = require('./routes/issues.routes');
const actionLogRoutes = require('./routes/actionLogs.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const swaggerRoutes = require('./routes/swagger.routes');

// --- API Routing ---

// Serve Swagger documentation
app.use('/api-docs', swaggerRoutes);

// Create a central router for versioned API endpoints
const apiRouter = express.Router();

// Mount individual route modules under the central router
apiRouter.use('/auth', authRoutes);
apiRouter.use('/agents', agentRoutes);
apiRouter.use('/issues', issueRoutes);
apiRouter.use('/actionLogs', actionLogRoutes);
apiRouter.use('/dashboard', dashboardRoutes);

// Mount the versioned API router under the /api/v1 path
app.use('/api/v1', apiRouter);


// --- Database Synchronization and Server Start ---

// Sync all defined models to the database.
// `force: false` prevents dropping tables on every sync.
sequelize.sync({ force: false }).then(() => {
    console.log('Database successfully synced.');
    // Start the Express server
    const PORT = 3100;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
    console.error('Unable to sync database:', err);
});
