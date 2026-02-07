import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import KanbanBoard from "../../components/KanbanBoard";
import { useWebSocket } from "../../hooks/useWebSocket";

// Mock the WebSocket hook
vi.mock("../../hooks/useWebSocket");

describe("KanbanBoard Component", () => {
  const mockCreateTask = vi.fn();
  const mockUpdateTask = vi.fn();
  const mockMoveTask = vi.fn();
  const mockDeleteTask = vi.fn();

  const mockTasks = [
    {
      id: "task-1",
      title: "Test Task 1",
      description: "Description 1",
      status: "todo",
      priority: "High",
      category: "Bug",
      attachments: [],
      createdAt: Date.now(),
    },
    {
      id: "task-2",
      title: "Test Task 2",
      description: "Description 2",
      status: "in-progress",
      priority: "Medium",
      category: "Feature",
      attachments: [],
      createdAt: Date.now(),
    },
    {
      id: "task-3",
      title: "Test Task 3",
      description: "Description 3",
      status: "done",
      priority: "Low",
      category: "Enhancement",
      attachments: [],
      createdAt: Date.now(),
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    useWebSocket.mockReturnValue({
      tasks: mockTasks,
      isConnected: true,
      isLoading: false,
      createTask: mockCreateTask,
      updateTask: mockUpdateTask,
      moveTask: mockMoveTask,
      deleteTask: mockDeleteTask,
    });
  });

  it("should render loading state", () => {
    useWebSocket.mockReturnValue({
      tasks: [],
      isConnected: false,
      isLoading: true,
      createTask: mockCreateTask,
      updateTask: mockUpdateTask,
      moveTask: mockMoveTask,
      deleteTask: mockDeleteTask,
    });

    render(<KanbanBoard />);
    expect(screen.getByText("Loading tasks...")).toBeInTheDocument();
  });

  it("should render all three columns", () => {
    render(<KanbanBoard />);
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it("should display tasks in correct columns", () => {
    render(<KanbanBoard />);
    expect(screen.getByText("Test Task 1")).toBeInTheDocument();
    expect(screen.getByText("Test Task 2")).toBeInTheDocument();
    expect(screen.getByText("Test Task 3")).toBeInTheDocument();
  });

  it("should show connection status", () => {
    render(<KanbanBoard />);
    expect(screen.getByText("🟢 Connected")).toBeInTheDocument();
  });

  it("should show disconnected status when not connected", () => {
    useWebSocket.mockReturnValue({
      tasks: mockTasks,
      isConnected: false,
      isLoading: false,
      createTask: mockCreateTask,
      updateTask: mockUpdateTask,
      moveTask: mockMoveTask,
      deleteTask: mockDeleteTask,
    });

    render(<KanbanBoard />);
    expect(screen.getByText("🔴 Disconnected")).toBeInTheDocument();
  });

  it("should open task form when Add Task button is clicked", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);

    const addButton = screen.getByText("+ Add Task");
    await user.click(addButton);

    expect(screen.getByText("Create New Task")).toBeInTheDocument();
  });

  it("should call deleteTask when delete button is clicked", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(true);

    render(<KanbanBoard />);

    const deleteButtons = screen.getAllByText("Delete");
    await user.click(deleteButtons[0]);

    await waitFor(() => {
      expect(mockDeleteTask).toHaveBeenCalledWith("task-1");
    });
  });

  it("should display task progress chart", () => {
    render(<KanbanBoard />);
    expect(screen.getByText("Task Progress Overview")).toBeInTheDocument();
    expect(screen.getByText("Total Tasks:")).toBeInTheDocument();
  });

  it("should calculate completion percentage correctly", () => {
    render(<KanbanBoard />);
    // 1 done task out of 3 total = 33%
    expect(screen.getByText("33%")).toBeInTheDocument();
  });
});
