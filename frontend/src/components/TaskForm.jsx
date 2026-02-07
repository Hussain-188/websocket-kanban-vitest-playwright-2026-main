import React, { useState } from "react";
import Select from "react-select";

const priorityOptions = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];

const categoryOptions = [
  { value: "Bug", label: "Bug" },
  { value: "Feature", label: "Feature" },
  { value: "Enhancement", label: "Enhancement" },
];

const TaskForm = ({ onSubmit, onCancel, initialTask = null }) => {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(
    initialTask?.description || "",
  );
  const [priority, setPriority] = useState(
    initialTask
      ? priorityOptions.find((p) => p.value === initialTask.priority)
      : priorityOptions[1],
  );
  const [category, setCategory] = useState(
    initialTask
      ? categoryOptions.find((c) => c.value === initialTask.category)
      : categoryOptions[0],
  );
  const [attachments, setAttachments] = useState(
    initialTask?.attachments || [],
  );
  const [fileError, setFileError] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "application/pdf",
    ];

    if (!validTypes.includes(file.type)) {
      setFileError(
        "Invalid file type. Only images (JPEG, PNG, GIF, WebP) and PDFs are allowed.",
      );
      e.target.value = "";
      return;
    }

    setFileError("");

    // Mock URL for file (in real app, upload to server/cloud)
    const mockUrl = URL.createObjectURL(file);

    const newAttachment = {
      name: file.name,
      url: mockUrl,
      type: file.type,
    };

    setAttachments([...attachments, newAttachment]);
    e.target.value = "";
  };

  const removeAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    const taskData = {
      id:
        initialTask?.id ||
        `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: title.trim(),
      description: description.trim(),
      status: initialTask?.status || "todo",
      priority: priority.value,
      category: category.value,
      attachments,
      createdAt: initialTask?.createdAt || Date.now(),
    };

    onSubmit(taskData);
  };

  return (
    <div className="task-form-overlay">
      <div className="task-form">
        <h3>{initialTask ? "Edit Task" : "Create New Task"}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <Select
              value={priority}
              onChange={setPriority}
              options={priorityOptions}
              className="react-select"
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <Select
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              className="react-select"
            />
          </div>

          <div className="form-group">
            <label>Attachments (Images or PDFs only)</label>
            <input
              type="file"
              onChange={handleFileUpload}
              accept="image/*,.pdf"
            />
            {fileError && <div className="error-message">{fileError}</div>}
          </div>

          {attachments.length > 0 && (
            <div className="attachments-preview">
              <h4>Attached Files:</h4>
              {attachments.map((att, index) => (
                <div key={index} className="attachment-item">
                  {att.type.startsWith("image/") && (
                    <img
                      src={att.url}
                      alt={att.name}
                      className="attachment-preview-img"
                    />
                  )}
                  <span>{att.name}</span>
                  <button type="button" onClick={() => removeAttachment(index)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {initialTask ? "Update Task" : "Create Task"}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
