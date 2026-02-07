import { useEffect, useState } from "react";
import io from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";

export const useWebSocket = () => {
  const [socket, setSocket] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Create socket connection
    const socketInstance = io(SOCKET_URL);

    socketInstance.on("connect", () => {
      setIsConnected(true);
    });

    socketInstance.on("disconnect", () => {
      setIsConnected(false);
    });

    // Listen for task sync from server
    socketInstance.on("sync:tasks", (syncedTasks) => {
      setTasks(syncedTasks);
      setIsLoading(false);
    });

    setSocket(socketInstance);

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect();
    };
  }, []);

  // Create task
  const createTask = (task) => {
    if (socket) {
      socket.emit("task:create", task);
    }
  };

  // Update task
  const updateTask = (task) => {
    if (socket) {
      socket.emit("task:update", task);
    }
  };

  // Move task (change status)
  const moveTask = (id, status) => {
    if (socket) {
      socket.emit("task:move", { id, status });
    }
  };

  // Delete task
  const deleteTask = (id) => {
    if (socket) {
      socket.emit("task:delete", { id });
    }
  };

  return {
    tasks,
    isConnected,
    isLoading,
    createTask,
    updateTask,
    moveTask,
    deleteTask,
  };
};
