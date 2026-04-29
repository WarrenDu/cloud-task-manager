const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createTaskHandler,
  getTasksHandler,
  updateTaskStatusHandler,
  deleteTaskHandler
} = require("../controllers/taskController");

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTaskHandler);
router.get("/project/:projectId", getTasksHandler);
router.patch("/:id/status", updateTaskStatusHandler);
router.delete("/:id", deleteTaskHandler);

module.exports = router;
