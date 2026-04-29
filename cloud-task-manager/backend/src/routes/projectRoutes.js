const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createProjectHandler,
  getProjectsHandler,
  deleteProjectHandler
} = require("../controllers/projectController");

const router = express.Router();

router.use(authMiddleware);

router.post("/", createProjectHandler);
router.get("/", getProjectsHandler);
router.delete("/:id", deleteProjectHandler);

module.exports = router;
