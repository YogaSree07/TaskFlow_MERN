# TaskFlow – Smart Task Management System

TaskFlow is a full-stack task management application built for the Frigga Cloud Labs Software Developer Intern practical assessment. It helps users create, organize, prioritize and track everyday tasks through a clean React interface backed by a REST API and MongoDB.

## Features

- Create tasks with title, description, priority, status and optional due date.
- View tasks stored in MongoDB.
- Edit task details and update task status.
- Delete tasks with a confirmation prompt.
- Search tasks by title or description.
- Filter tasks by status and priority.
- Dashboard summary for total, pending, in-progress and completed tasks.
- Frontend and backend input validation.
- Centralized API error handling and meaningful HTTP status codes.
- Responsive layout for desktop and mobile.

## Technology stack

- MongoDB Atlas / MongoDB – persistent document database
- Express.js – REST API and middleware
- React.js – component-based user interface
- Node.js – server runtime
- Mongoose – MongoDB object modelling
- Webpack + Babel – React build tooling

## Application architecture

```text
Browser
  |
  | React UI (client/src)
  v
Express REST API (server/server.js)
  |
  +-- Routes (server/routes/taskRoutes.js)
  |
  +-- Controllers (server/controllers/taskController.js)
  |
  +-- Mongoose Model (server/models/Task.js)
  |
  v
MongoDB database (Task collection)
```

## Project structure

```text
TaskFlow_MERN/
├── client/
│   ├── public/index.html
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── styles.css
│   ├── package.json
│   └── webpack.config.js
├── server/
│   ├── controllers/taskController.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Requirements

- Node.js 18 or later (Node.js 24 is supported)
- npm
- MongoDB Atlas account or a local MongoDB server
- Visual Studio Code (recommended)

## Setup and installation

1. Download or clone this repository and open its root folder in VS Code.
2. Install backend dependencies from the project root:

   ```bash
   npm install
   ```

3. Install frontend dependencies:

   ```bash
   cd client
   npm install
   cd ..
   ```

4. Create a file named `.env` in the project root by copying `.env.example`.
5. Replace `MONGODB_URI` with your own MongoDB connection string. In MongoDB Atlas, create a database user, allow your development IP address in Network Access, and copy the Node.js connection string. Replace the username, password and cluster placeholder. URL-encode special characters in the database password.
6. Build the React frontend:

   ```bash
   npm run build:client
   ```

7. Start the application:

   ```bash
   npm start
   ```

8. Open **http://localhost:5000** in your browser.

For backend auto-restart during development, use `npm run dev` from the project root after building the frontend.

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check API and database connection state |
| GET | `/tasks` | Get all tasks; supports `search`, `status`, `priority` query parameters |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update task fields |
| DELETE | `/tasks/:id` | Delete a task |

### Example POST body

```json
{
  "title": "Complete React assignment",
  "description": "Finish the components and test the API",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

## Testing checklist

Test these workflows after starting the app:

1. Open `http://localhost:5000/api/health` and confirm `success: true` and `database: "connected"`.
2. Create a task with a valid title and confirm it appears in the task list.
3. Try a title shorter than 3 characters and confirm validation prevents it.
4. Edit a task title or description and confirm the updated value appears.
5. Change a task status and confirm the status badge and dashboard summary update.
6. Search by a word in a task title or description.
7. Filter by status and priority.
8. Delete a task and confirm it disappears.
9. Refresh the page and confirm saved tasks remain in MongoDB.

API testing can also be done with Thunder Client or Postman. The API returns JSON with a `success` flag and an explanatory message.

## Screenshots / demonstration

Add genuine screenshots of your running application to a `screenshots/` folder and embed them here before submission. Suggested screenshots:
- `screenshots/dashboard.png` – dashboard and task list
- `screenshots/create-task.png` – task creation form
- `screenshots/edit-task.png` – edited task and status

Do not add mock screenshots. Capture the actual running application.

## AI Development Experience – Code0

Code0 was used through the VS Code extension to understand and review the TaskFlow application. Its suggestions were inspected against the project source code, and no code changes were made automatically during these review activities.

### Activity 1 – Understanding Project Architecture
- **Prompt:** Explain the architecture of my TaskFlow MERN project. Identify how React communicates with Express and how MongoDB stores task data. Do not modify any files.
- **Code0 contribution:** Explained the React frontend, Express routes and controllers, Mongoose model, and MongoDB data flow.
- **Independent verification:** Checked the corresponding source files, including `App.jsx`, `server.js`, `taskRoutes.js`, `taskController.js`, and `Task.js`.
- **Outcome:** Understood how a task request travels from the React interface to MongoDB and back.

### Activity 2 – Code Quality and Security Review
- **Prompt:** Review my TaskFlow MERN project for code quality, validation, error handling and security issues. Identify any bugs or improvements. Do not modify any files.
- **Code0 contribution:** Identified areas for improvement, including missing authentication, unrestricted CORS, search regex handling, overlapping requests, and error-message exposure.
- **Independent verification:** Reviewed the mentioned source files and compared the suggestions with the existing implementation.
- **Outcome:** Identified security and maintainability improvements for future development.

### Activity 3 – REST API Review
- **Prompt:** Review the TaskFlow REST API endpoints GET, POST, PUT and DELETE. Check request validation, invalid task IDs, missing fields and database errors. Suggest practical API test cases and expected HTTP status codes.
- **Code0 contribution:** Reviewed the API validation and error-handling logic and suggested test cases for successful requests, invalid inputs, missing records, and database errors.
- **Independent verification:** Checked the route definitions, controller logic, and error middleware.
- **Outcome:** Understood the expected API responses, including HTTP 400, 404, and 500 scenarios. The suggested API test cases were not executed as part of this review.

### Activity 4 – Frontend and Backend Edge-Case Review
- **Prompt:** Review my TaskFlow application for frontend and backend debugging issues. Check task creation, editing, deleting, search, filtering, loading states and API error handling. Identify any edge cases that I should manually test. Do not modify any files.
- **Code0 contribution:** Identified possible stale search results, filtered dashboard counts, regex search edge cases, refresh failures after mutations, date display issues, and empty update requests.
- **Independent verification:** Compared the findings with the relevant frontend and backend source files.
- **Outcome:** Prepared additional manual test scenarios for search, filters, task updates, dates, and API failures.

**Note:** These activities were code-review and analysis tasks. Code0 did not modify project files or execute the suggested API edge-case tests.