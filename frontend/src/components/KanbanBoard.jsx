import React, { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useWebSocket } from "../hooks/useWebSocket";
import KanbanColumn from "./KanbanColumn";
import TaskForm from "./TaskForm";
import TaskProgressChart from "./TaskProgressChart";
import TaskCard from "./TaskCard";

function KanbanBoard() {
  const {
    tasks,
    isConnected,
    isLoading,
    createTask,
    updateTask,
    moveTask,
    deleteTask,
  } = useWebSocket();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  // Filter tasks by status
  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress");
  const doneTasks = tasks.filter((t) => t.status === "done");

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Check if dropping over a column
    if (["todo", "in-progress", "done"].includes(overId)) {
      const task = tasks.find((t) => t.id === activeId);
      if (task && task.status !== overId) {
        moveTask(activeId, overId);
      }
    }
  };

  const handleDragEnd = () => {
    setActiveId(null);
  };

  const handleCreateTask = (taskData) => {
    createTask(taskData);
    setShowForm(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleUpdateTask = (taskData) => {
    updateTask(taskData);
    setShowForm(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null;

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="kanban-board-container">
      <div className="board-header">
        <div className="connection-status">
          <span
            className={`status-indicator ${isConnected ? "connected" : "disconnected"}`}
          >
            {isConnected ? "🟢 Connected" : "🔴 Disconnected"}
          </span>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-add-task">
          + Add Task
        </button>
      </div>

      <TaskProgressChart tasks={tasks} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          <KanbanColumn
            status="todo"
            tasks={todoTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
          <KanbanColumn
            status="in-progress"
            tasks={inProgressTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
          <KanbanColumn
            status="done"
            tasks={doneTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        </div>

        <DragOverlay>
          {activeTask ? (
            <div style={{ cursor: "grabbing" }}>
              <TaskCard
                task={activeTask}
                onEdit={() => {}}
                onDelete={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {showForm && (
        <TaskForm
          initialTask={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}

export default KanbanBoard;
