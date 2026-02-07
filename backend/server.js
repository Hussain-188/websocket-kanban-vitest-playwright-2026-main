const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// In-memory task storage
let tasks = [];

// Helper function to validate task structure
const isValidTask = (task) => {
  if (!task || typeof task !== "object") return false;

  const hasRequiredFields =
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.description === "string" &&
    ["todo", "in-progress", "done"].includes(task.status) &&
    ["Low", "Medium", "High"].includes(task.priority) &&
    ["Bug", "Feature", "Enhancement"].includes(task.category) &&
    Array.isArray(task.attachments) &&
    typeof task.createdAt === "number";

  if (!hasRequiredFields) return false;

  // Validate attachments structure
  const validAttachments = task.attachments.every(
    (att) =>
      typeof att.name === "string" &&
      typeof att.url === "string" &&
      typeof att.type === "string",
  );

  return validAttachments;
};

// Helper function to find task by ID
const findTaskById = (id) => {
  return tasks.findIndex((task) => task.id === id);
};

// Broadcast tasks to all clients
const syncTasks = () => {
  io.emit("sync:tasks", tasks);
};

io.on("connection", (socket) => {
  // Send all existing tasks to newly connected client
  socket.emit("sync:tasks", tasks);

  // Handle task creation
  socket.on("task:create", (newTask) => {
    try {
      if (!isValidTask(newTask)) return;

      // Add task to memory
      tasks.push(newTask);

      // Broadcast updated task list to all clients
      syncTasks();
    } catch (error) {
      // Silently handle errors to prevent server crashes
    }
  });

  // Handle task update (title, description, priority, category, attachments)
  socket.on("task:update", (updatedTask) => {
    try {
      if (!updatedTask || !updatedTask.id) return;

      const taskIndex = findTaskById(updatedTask.id);
      if (taskIndex === -1) return;

      // Update only allowed fields, preserve others
      const currentTask = tasks[taskIndex];
      tasks[taskIndex] = {
        ...currentTask,
        title:
          typeof updatedTask.title === "string"
            ? updatedTask.title
            : currentTask.title,
        description:
          typeof updatedTask.description === "string"
            ? updatedTask.description
            : currentTask.description,
        priority: ["Low", "Medium", "High"].includes(updatedTask.priority)
          ? updatedTask.priority
          : currentTask.priority,
        category: ["Bug", "Feature", "Enhancement"].includes(
          updatedTask.category,
        )
          ? updatedTask.category
          : currentTask.category,
        attachments: Array.isArray(updatedTask.attachments)
          ? updatedTask.attachments
          : currentTask.attachments,
      };

      // Broadcast updated task list
      syncTasks();
    } catch (error) {
      // Silently handle errors
    }
  });

  // Handle task move (status change only)
  socket.on("task:move", (payload) => {
    try {
      if (!payload || !payload.id || !payload.status) return;

      const taskIndex = findTaskById(payload.id);
      if (taskIndex === -1) return;

      // Validate status
      if (!["todo", "in-progress", "done"].includes(payload.status)) return;

      // Update only the status field
      tasks[taskIndex].status = payload.status;

      // Broadcast updated task list
      syncTasks();
    } catch (error) {
      // Silently handle errors
    }
  });

  // Handle task deletion
  socket.on("task:delete", (payload) => {
    try {
      if (!payload || !payload.id) return;

      const taskIndex = findTaskById(payload.id);
      if (taskIndex === -1) return;

      // Remove task from memory
      tasks.splice(taskIndex, 1);

      // Broadcast updated task list
      syncTasks();
    } catch (error) {
      // Silently handle errors
    }
  });

  socket.on("disconnect", () => {
    // Client disconnected
  });
});

server.listen(5000, () => console.log("Server running on port 5000"));
