import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const priorityColors = {
  Low: "#4caf50",
  Medium: "#ff9800",
  High: "#f44336",
};

const categoryIcons = {
  Bug: "🐛",
  Feature: "✨",
  Enhancement: "🚀",
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="task-card"
    >
      <div className="task-header">
        <span className="task-category">
          {categoryIcons[task.category]} {task.category}
        </span>
        <span
          className="task-priority"
          style={{ backgroundColor: priorityColors[task.priority] }}
        >
          {task.priority}
        </span>
      </div>

      <h4 className="task-title">{task.title}</h4>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.attachments && task.attachments.length > 0 && (
        <div className="task-attachments">
          📎 {task.attachments.length} attachment
          {task.attachments.length > 1 ? "s" : ""}
        </div>
      )}

      <div className="task-actions">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(task);
          }}
          className="btn-edit"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="btn-delete"
        >
          Delete
        </button>
      </div>

      <div className="task-date">
        {new Date(task.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
};

export default TaskCard;
