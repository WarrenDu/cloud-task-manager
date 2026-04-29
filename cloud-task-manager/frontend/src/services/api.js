const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {})
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export async function registerUser(name, email, password) {
  return request("/auth/register", {
    method: "POST",
    body: { name, email, password }
  });
}

export async function loginUser(email, password) {
  return request("/auth/login", {
    method: "POST",
    body: { email, password }
  });
}

export async function getProjects(token) {
  return request("/projects", {
    method: "GET",
    token
  });
}

export async function createProject(token, title, description) {
  return request("/projects", {
    method: "POST",
    token,
    body: { title, description }
  });
}

export async function deleteProject(token, projectId) {
  return request(`/projects/${projectId}`, {
    method: "DELETE",
    token
  });
}

export async function getTasks(token, projectId) {
  return request(`/tasks/project/${projectId}`, {
    method: "GET",
    token
  });
}

export async function createTask(token, projectId, title, description, dueDate) {
  return request("/tasks", {
    method: "POST",
    token,
    body: { projectId, title, description, dueDate }
  });
}

export async function updateTaskStatus(token, taskId, status) {
  return request(`/tasks/${taskId}/status`, {
    method: "PATCH",
    token,
    body: { status }
  });
}

export async function deleteTask(token, taskId) {
  return request(`/tasks/${taskId}`, {
    method: "DELETE",
    token
  });
}
