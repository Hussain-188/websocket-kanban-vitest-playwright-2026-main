📝 WebSocket-Powered Kanban Board

A real-time Kanban board application built to demonstrate proficiency in React, WebSockets (Socket.IO), and frontend testing using Vitest and Playwright.

This project allows multiple users to collaboratively manage tasks in real time, with instant synchronization across clients.

📌 Project Overview

The application implements a Kanban workflow with three columns:

To Do

In Progress

Done

Users can create, update, move, and delete tasks.
All updates are synchronized in real time using WebSockets, ensuring that changes made by one user are immediately visible to others.

The project also focuses heavily on testing, including unit tests, integration tests, and end-to-end (E2E) tests.

🚀 Features Implemented
✅ Core Kanban Features

Create new tasks with title and description

Move tasks between columns using drag and drop

Update and delete tasks

Real-time synchronization across multiple clients using WebSockets

✅ Task Enhancements

Assign Priority: Low, Medium, High

Assign Category: Bug, Feature, Enhancement

Upload attachments (images and PDFs)

Image preview for uploaded images

Validation for unsupported file types

✅ Real-Time Visualization

Task progress graph showing:

Number of tasks in each column

Completion percentage (Done vs Total)

Graph updates dynamically as tasks change

✅ Testing

Unit tests using Vitest

Integration tests using Vitest

End-to-End tests using Playwright

🛠 Tech Stack
Frontend

React

Socket.IO Client

React DnD (drag & drop)

react-select

Chart.js / Recharts

Vitest

React Testing Library

Playwright

Backend

Node.js

Express

Socket.IO

In-memory task storage

📂 Project Structure
websocket-kanban-vitest-playwright
│── backend/
│   ├── server.js
│   ├── package.json
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── KanbanBoard.jsx
│   │   ├── tests/
│   │   │   ├── unit/
│   │   │   ├── integration/
│   │   │   └── e2e/
│   ├── package.json
│
└── README.md
⚙️ How to Run the Project
1️⃣ Backend Setup
cd backend
npm install
node server.js

The backend will start a Socket.IO server for real-time task synchronization.

2️⃣ Frontend Setup
cd frontend
npm install
npm run dev   # or npm start

Open the application in the browser.
To test real-time sync, open the app in two browser tabs.

🧪 Running Tests
Unit & Integration Tests (Vitest)
cd frontend
npm run test

Covers:

Task creation, update, and deletion

WebSocket state synchronization

Drag-and-drop logic

End-to-End Tests (Playwright)
npx playwright install
npm run test:e2e

Covers:

Creating tasks

Dragging tasks between columns

Deleting tasks

Selecting priority and category

File upload validation

Real-time graph updates

🔌 WebSocket Events

The backend uses the following WebSocket events:

sync:tasks – Sends all tasks to connected clients

task:create – Adds a new task

task:update – Updates task details

task:move – Moves a task between columns

task:delete – Deletes a task

After every change, all connected clients receive the updated task list.

📊 Evaluation Alignment

This project directly addresses the evaluation criteria:

WebSocket Implementation – Real-time task sync using Socket.IO

React Component Structure – Clean, reusable components

Testing Coverage – Unit, integration, and E2E tests included

Code Quality – Readable, well-structured, and commented code

UI & UX – Intuitive Kanban layout with live updates

📌 Notes

Tasks are stored in memory for simplicity.

File uploads use simulated storage.

Authentication and deployment were intentionally excluded as they were not part of the requirements.

👤 Author

Mohamed Hussain
Computer Science Engineering Student
Focused on full-stack web development and real-time applications.