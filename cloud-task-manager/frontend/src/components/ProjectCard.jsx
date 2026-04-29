import React from "react";
function ProjectCard({ project, selected, onSelect, onDelete }) {
  const total = Number(project.total_tasks || 0);
  const completed = Number(project.completed_tasks || 0);
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <article className={`project-card ${selected ? "selected" : ""}`}>
      <button className="project-content" onClick={onSelect}>
        <h3>{project.title}</h3>
        <p>{project.description || "No description"}</p>
        <small>{progress}% complete</small>
      </button>

      <button className="danger" onClick={onDelete}>
        Delete
      </button>
    </article>
  );
}

export default ProjectCard;
