const {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  deleteTask
} = require("../models/taskModel");

async function createTaskHandler(req, res, next) {
  try {
    const { projectId, title, description, dueDate } = req.body;

    if (!projectId || !title) {
      return res.status(400).json({ message: "Project ID and task title are required." });
    }

    const task = await createTask(projectId, title, description || "", dueDate || null);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

async function getTasksHandler(req, res, next) {
  try {
    const tasks = await getTasksByProject(req.params.projectId);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

async function updateTaskStatusHandler(req, res, next) {
  try {
    const { status } = req.body;

    const allowedStatuses = ["todo", "in_progress", "done"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid task status." });
    }

    const updatedTask = await updateTaskStatus(req.params.id, status);

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
}

async function deleteTaskHandler(req, res, next) {
  try {
    const deletedTask = await deleteTask(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTaskHandler,
  getTasksHandler,
  updateTaskStatusHandler,
  deleteTaskHandler
};
