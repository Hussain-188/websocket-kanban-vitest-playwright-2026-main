import { test, expect } from "@playwright/test";

const APP_URL = process.env.APP_URL || "http://localhost:5173";

test.describe("Kanban Board E2E Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL);
    await expect(page.getByText("Real-time Kanban Board")).toBeVisible();
    // Wait for initial sync
    await page.waitForTimeout(1000);
  });

  test("should display the Kanban board with three columns", async ({
    page,
  }) => {
    await expect(page.getByText("To Do")).toBeVisible();
    await expect(page.getByText("In Progress")).toBeVisible();
    await expect(page.getByText("Done")).toBeVisible();
  });

  test("should show connection status", async ({ page }) => {
    const status = page.locator(".connection-status");
    await expect(status).toBeVisible();
  });

  test("should display task progress chart", async ({ page }) => {
    await expect(page.getByText("Task Progress Overview")).toBeVisible();
    await expect(page.getByText("Total Tasks:")).toBeVisible();
    await expect(page.getByText("Completion:")).toBeVisible();
  });

  test("User can create a new task", async ({ page }) => {
    // Click Add Task button
    await page.click("text=+ Add Task");

    // Wait for form to appear
    await expect(page.getByText("Create New Task")).toBeVisible();

    // Fill in task details
    await page.fill('input[placeholder="Enter task title"]', "E2E Test Task");
    await page.fill(
      'textarea[placeholder="Enter task description"]',
      "This is a test task from E2E",
    );

    // Select priority
    await page.click('.react-select:has-text("Medium")');
    await page.click("text=High");

    // Select category
    await page.locator(".react-select").nth(1).click();
    await page.click("text=Feature");

    // Submit form
    await page.click("text=Create Task");

    // Verify task appears in To Do column
    await expect(page.getByText("E2E Test Task")).toBeVisible();
    await expect(page.getByText("This is a test task from E2E")).toBeVisible();
  });

  test("User can edit a task", async ({ page }) => {
    // First create a task
    await page.click("text=+ Add Task");
    await page.fill('input[placeholder="Enter task title"]', "Task to Edit");
    await page.fill(
      'textarea[placeholder="Enter task description"]',
      "Original description",
    );
    await page.click("text=Create Task");

    // Wait for task to appear
    await expect(page.getByText("Task to Edit")).toBeVisible();

    // Click Edit button
    await page.locator('.task-card:has-text("Task to Edit") .btn-edit').click();

    // Wait for form
    await expect(page.getByText("Edit Task")).toBeVisible();

    // Update task
    await page.fill(
      'input[placeholder="Enter task title"]',
      "Edited Task Title",
    );
    await page.fill(
      'textarea[placeholder="Enter task description"]',
      "Updated description",
    );

    // Submit
    await page.click("text=Update Task");

    // Verify changes
    await expect(page.getByText("Edited Task Title")).toBeVisible();
    await expect(page.getByText("Updated description")).toBeVisible();
  });

  test("User can delete a task", async ({ page }) => {
    // Create a task first
    await page.click("text=+ Add Task");
    await page.fill('input[placeholder="Enter task title"]', "Task to Delete");
    await page.click("text=Create Task");

    // Wait for task to appear
    await expect(page.getByText("Task to Delete")).toBeVisible();

    // Setup dialog handler
    page.on("dialog", (dialog) => dialog.accept());

    // Click delete button
    await page
      .locator('.task-card:has-text("Task to Delete") .btn-delete')
      .click();

    // Verify task is removed
    await expect(page.getByText("Task to Delete")).not.toBeVisible({
      timeout: 2000,
    });
  });

  test("User can change task priority and category", async ({ page }) => {
    // Create a task
    await page.click("text=+ Add Task");
    await page.fill('input[placeholder="Enter task title"]', "Priority Test");
    await page.click("text=Create Task");

    await expect(page.getByText("Priority Test")).toBeVisible();

    // Edit the task
    await page
      .locator('.task-card:has-text("Priority Test") .btn-edit')
      .click();

    // Change priority to High
    await page.click('.react-select:has-text("Medium")');
    await page.click("text=High");

    // Change category
    await page.locator(".react-select").nth(1).click();
    await page.click("text=Enhancement");

    await page.click("text=Update Task");

    // Verify changes (check for High priority badge)
    const taskCard = page.locator('.task-card:has-text("Priority Test")');
    await expect(
      taskCard.locator('.task-priority:has-text("High")'),
    ).toBeVisible();
    await expect(taskCard.getByText("🚀 Enhancement")).toBeVisible();
  });

  test("User can upload valid image file", async ({ page }) => {
    await page.click("text=+ Add Task");
    await page.fill('input[placeholder="Enter task title"]', "Task with Image");

    // Create a mock file upload
    const fileInput = page.locator('input[type="file"]');

    // Set files (this simulates file selection)
    await fileInput.setInputFiles({
      name: "test-image.png",
      mimeType: "image/png",
      buffer: Buffer.from("fake-image-content"),
    });

    // Check if attachment is shown
    await expect(page.getByText("test-image.png")).toBeVisible();

    await page.click("text=Create Task");

    // Verify task with attachment indicator
    const taskCard = page.locator('.task-card:has-text("Task with Image")');
    await expect(taskCard.getByText("📎 1 attachment")).toBeVisible();
  });

  test("User cannot upload invalid file type", async ({ page }) => {
    await page.click("text=+ Add Task");
    await page.fill(
      'input[placeholder="Enter task title"]',
      "Task with Invalid File",
    );

    const fileInput = page.locator('input[type="file"]');

    await fileInput.setInputFiles({
      name: "test-file.exe",
      mimeType: "application/x-msdownload",
      buffer: Buffer.from("fake-content"),
    });

    // Should show error message
    await expect(page.getByText(/Invalid file type/i)).toBeVisible();
  });

  test("Chart updates when tasks change", async ({ page }) => {
    // Get initial task count
    const initialCount = await page
      .locator(".stat-value")
      .first()
      .textContent();

    // Add a new task
    await page.click("text=+ Add Task");
    await page.fill(
      'input[placeholder="Enter task title"]',
      "Chart Update Test",
    );
    await page.click("text=Create Task");

    // Wait for chart to update
    await page.waitForTimeout(500);

    // Verify chart shows updated count
    const updatedCount = await page
      .locator(".stat-value")
      .first()
      .textContent();
    expect(parseInt(updatedCount)).toBeGreaterThan(parseInt(initialCount));
  });

  test("Multiple browser tabs sync in real-time", async ({ browser }) => {
    // Create two pages (tabs)
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto(APP_URL);
    await page2.goto(APP_URL);

    await page1.waitForTimeout(1000);
    await page2.waitForTimeout(1000);

    // Create task in first tab
    await page1.click("text=+ Add Task");
    await page1.fill(
      'input[placeholder="Enter task title"]',
      "Multi-Tab Sync Test",
    );
    await page1.click("text=Create Task");

    // Verify task appears in first tab
    await expect(page1.getByText("Multi-Tab Sync Test")).toBeVisible();

    // Wait for sync and check second tab
    await page2.waitForTimeout(1500);
    await expect(page2.getByText("Multi-Tab Sync Test")).toBeVisible();

    await context.close();
  });
});
