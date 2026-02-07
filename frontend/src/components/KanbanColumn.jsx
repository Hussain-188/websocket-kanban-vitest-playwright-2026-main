import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const columnConfig = {
  todo: { title: "To Do", color: "#e3f2fd" },
  "in-progress": { title: "In Progress", color: "#fff3e0" },
  done: { title: "Done", color: "#e8f5e9" },
};

const KanbanColumn = ({ status, tasks, onEdit, onDelete }) => {
  const { setNodeRef } = useDroppable({
    id: status,
  });

  const config = columnConfig[status];

  return (
    <div className="kanban-column" ref={setNodeRef}>
      <div className="column-header" style={{ backgroundColor: config.color }}>
        <h3>{config.title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className="column-content">
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>
        {tasks.length === 0 && <div className="empty-column">No tasks</div>}
      </div>
    </div>
  );
};

export default KanbanColumn;
