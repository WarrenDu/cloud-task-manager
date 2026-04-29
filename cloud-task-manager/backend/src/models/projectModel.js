const pool = require("../config/db");

async function createProject(userId, title, description) {
  const result = await pool.query(
    `INSERT INTO projects (user_id, title, description)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [userId, title, description]
  );

  return result.rows[0];
}

async function getProjectsByUser(userId) {
  const result = await pool.query(
    `SELECT 
      p.*,
      COUNT(t.id) AS total_tasks,
      COUNT(CASE WHEN t.status = 'done' THEN 1 END) AS completed_tasks
     FROM projects p
     LEFT JOIN tasks t ON p.id = t.project_id
     WHERE p.user_id = $1
     GROUP BY p.id
     ORDER BY p.created_at DESC`,
    [userId]
  );

  return result.rows;
}

async function deleteProject(userId, projectId) {
  const result = await pool.query(
    `DELETE FROM projects
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [projectId, userId]
  );

  return result.rows[0];
}

module.exports = {
  createProject,
  getProjectsByUser,
  deleteProject
};
