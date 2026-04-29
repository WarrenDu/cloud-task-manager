import React, { useEffect, useMemo, useState } from "react";
import {
  createProject,
  createTask,
  deleteProject,
  deleteTask,
  getProjects,
  getTasks,
  updateTaskStatus
} from "../services/api";
import ProjectCard from "../components/ProjectCard";
import TaskList from "../components/TaskList";

function Dashboard({ token, user, onLogout }) {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [error, setError] = useState("");

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter((task) => task.status === "done").length;
    return Math.round((completed / tasks.length) * 100);
  }, [tasks]);

  async function loadProjects() {
    const data = await getProjects(token);
    setProjects(data);

    if (!selectedProject && data.length > 0) {
      setSelectedProject(data[0]);
    }
  }

  async function loadTasks(projectId) {
    if (!projectId) return;
    const data = await getTasks(token, projectId);
    setTasks(data);
  }

  useEffect(() => {
    loadProjects().catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (selectedProject) {
      loadTasks(selectedProject.id).catch((err) => setError(err.message));
    }
  }, [selectedProject]);

  async function handleCreateProject(event) {
    event.preventDefault();

    try {
      const project = await createProject(token, projectTitle, projectDescription);
      setProjects([project, ...projects]);
      setSelectedProject(project);
      setProjectTitle("");
      setProjectDescription("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteProject(projectId) {
    try {
      await deleteProject(token, projectId);
      const updatedProjects = projects.filter((project) => project.id !== projectId);
      setProjects(updatedProjects);
      setSelectedProject(updatedProjects[0] || null);
      setTasks([]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateTask(event) {
    event.preventDefault();

    if (!selectedProject) return;

    try {
      const task = await createTask(
        token,
        selectedProject.id,
        taskTitle,
        taskDescription,
        null
      );

      setTasks([task, ...tasks]);
      setTaskTitle("");
      setTaskDescription("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(taskId, status) {
    try {
      const updatedTask = await updateTaskStatus(token, taskId, status);

      setTasks(
        tasks.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteTask(taskId) {
    try {
      await deleteTask(token, taskId);
      setTasks(tasks.filter((task) => task.id !== taskId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>Cloud Task Manager</h1>
          <p className="muted">Welcome, {user?.name || "User"}</p>
        </div>

        <button className="secondary" onClick={onLogout}>
          Logout
        </button>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="grid">
        <aside className="panel">
          <h2>Projects</h2>

          <form onSubmit={handleCreateProject} className="form-stack">
            <input
              value={projectTitle}
              onChange={(event) => setProjectTitle(event.target.value)}
              placeholder="Project title"
            />
            <input
              value={projectDescription}
              onChange={(event) => setProjectDescription(event.target.value)}
              placeholder="Project description"
            />
            <button className="primary" type="submit">
              Add Project
            </button>
          </form>

          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                selected={selectedProject?.id === project.id}
                onSelect={() => setSelectedProject(project)}
                onDelete={() => handleDeleteProject(project.id)}
              />
            ))}
          </div>
        </aside>

        <section className="panel">
          <div className="section-header">
            <div>
              <h2>{selectedProject ? selectedProject.title : "No Project Selected"}</h2>
              <p className="muted">
                {selectedProject
                  ? selectedProject.description || "No description"
                  : "Create or select a project to start adding tasks."}
              </p>
            </div>

            <div className="progress-box">
              <span>{progress}%</span>
              <p>Complete</p>
            </div>
          </div>

          {selectedProject && (
            <>
              <form onSubmit={handleCreateTask} className="task-form">
                <input
                  value={taskTitle}
                  onChange={(event) => setTaskTitle(event.target.value)}
                  placeholder="Task title"
                />
                <input
                  value={taskDescription}
                  onChange={(event) => setTaskDescription(event.target.value)}
                  placeholder="Task description"
                />
                <button className="primary" type="submit">
                  Add Task
                </button>
              </form>

              <TaskList
                tasks={tasks}
                onStatusChange={handleStatusChange}
                onDelete={handleDeleteTask}
              />
            </>
          )}
        </section>
      </section>
    </main>
  );
}

export default Dashboard;
