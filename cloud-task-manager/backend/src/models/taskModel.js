const pool = require("../config/db");

async function createTask(projectId, title, description, dueDate) {
  const result = await pool.query(
    `INSERT INTO tasks (project_id, title, description, due_date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [projectId, title, description, dueDate]
  );

  return result.rows[0];
}

async function getTasksByProject(projectId) {
  const result = await pool.query(
    `SELECT * FROM tasks
     WHERE project_id = $1
     ORDER BY created_at DESC`,
    [projectId]
  );

  return result.rows;
}

async function updateTaskStatus(taskId, status) {
  const result = await pool.query(
    `UPDATE tasks
     SET status = $1
     WHERE id = $2
     RETURNING *`,
    [status, taskId]
  );

  return result.rows[0];
}

async function deleteTask(taskId) {
  const result = await pool.query(
    `DELETE FROM tasks
     WHERE id = $1
     RETURNING *`,
    [taskId]
  );

  return result.rows[0];
}

module.exports = {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  deleteTask
};
