# Firewatch Backend

Firewatch is a robust backend system for an incident management tool, designed to track, manage, and resolve issues efficiently. It provides a RESTful API for handling agents (users), issues, and action logs, with role-based access control and a dashboard for analytics.

## Features

- **Agent Management**: Create, view, update, and delete agents. Supports 'admin' and 'agent' roles.
- **Issue Tracking**: Create, update, and manage issues with detailed descriptions, statuses, and assignments.
- **Action Logging**: Automatically logs all significant actions on an issue, such as status changes and comments, providing a complete audit trail.
- **Authentication**: Secure JWT-based authentication for all API endpoints.
- **Role-Based Access**: Differentiated permissions for admins and regular agents.
- **Dashboard Analytics**: An endpoint to provide summary statistics for visualization on a frontend dashboard.
- **Swagger API Documentation**: Interactive API documentation for easy testing and integration.

## Technologies Used

- **Node.js & Express**: For building the RESTful API.
- **Sequelize**: As the ORM for interacting with the database.
- **SQLite**: As the database for development and production.
- **bcrypt**: for password hashing.
- **jsonwebtoken**: For generating and verifying JSON Web Tokens.
- **Helmet**: To secure the app by setting various HTTP headers.
- **CORS**: To enable Cross-Origin Resource Sharing.
- **Morgan**: For HTTP request logging.
- **Swagger UI Express**: For generating interactive API documentation.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd firewatch-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the server:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

2.  **Seed the database (Optional):**
    To populate the database with sample data, you can run the seed script:
    ```bash
    node sample_seed/seed.js
    ```

## API Endpoints

All endpoints are prefixed with `/api/v1`.

### Authentication

-   `POST /auth/register`: Register a new agent.
-   `POST /auth/login`: Log in as an agent and receive a JWT.

### Agents (Admin only)

-   `GET /agents`: List all agents.
-   `GET /agents/:id`: Get details for a specific agent.
-   `POST /agents`: Create a new agent.
-   `PUT /agents/:id`: Update an agent.
-   `DELETE /agents/:id`: Delete an agent.

### Issues

-   `GET /issues`: List all issues.
-   `GET /issues/:id`: Get a single issue by ID.
-   `POST /issues`: Create a new issue.
-   `PUT /issues/:id`: Update an issue (e.g., change status, assign to an agent).

### Action Logs

-   `GET /actionLogs/issue/:id`: Get all action logs for a specific issue.
-   `POST /actionLogs`: Manually create a new action log for an issue.

### Dashboard

-   `GET /dashboard/summary`: Get summary statistics for the dashboard.

### API Documentation

-   `GET /api-docs`: View the interactive Swagger API documentation.

## Data Models

### Agent

-   `id`: Integer (Primary Key)
-   `name`: String
-   `email`: String (Unique)
-   `password`: String (Hashed)
-   `role`: Enum ('admin', 'agent')

### Issue

-   `id`: Integer (Primary Key)
-   `title`: String
-   `description`: Text
-   `status`: Enum ('open', 'assigned', 'completed', 'rejected')
-   `assigneeId`: Integer (Foreign Key to Agent)
-   `tags`: String (Comma-separated)

### ActionLog

-   `id`: Integer (Primary Key)
-   `issueId`: Integer (Foreign Key to Issue)
-   `agentId`: Integer (Foreign Key to Agent)
-   `message`: Text
-   `statusChange`: Enum ('open', 'assigned', 'completed', 'rejected')
-   `RCA`: Text (Root Cause Analysis)
