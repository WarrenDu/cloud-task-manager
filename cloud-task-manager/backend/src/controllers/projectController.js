const {
  createProject,
  getProjectsByUser,
  deleteProject
} = require("../models/projectModel");

async function createProjectHandler(req, res, next) {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Project title is required." });
    }

    const project = await createProject(req.user.id, title, description || "");
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

async function getProjectsHandler(req, res, next) {
  try {
    const projects = await getProjectsByUser(req.user.id);
    res.json(projects);
  } catch (error) {
    next(error);
  }
}

async function deleteProjectHandler(req, res, next) {
  try {
    const deletedProject = await deleteProject(req.user.id, req.params.id);

    if (!deletedProject) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProjectHandler,
  getProjectsHandler,
  deleteProjectHandler
};
