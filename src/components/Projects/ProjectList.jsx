import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";
import ProjectForm from "./ProjectForm";
import TaskList from "../Tasks/TaskList";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [error, setError] = useState("");
  const { logout } = useAuth();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setError("");
    try {
      const response = await api.get("/api/projects");
      setProjects(response.data);
    } catch (err) {
      setError("Failed to load projects.");
    }
  };

  const deleteProject = async (projectId) => {
    setError("");
    try {
      await api.delete(`/api/projects/${projectId}`);
      setSelectedProject(null);
      fetchProjects();
    } catch (err) {
      setError("Failed to delete project.");
    }
  };

  return (
    <div>
      <div>
        <h2>My Projects</h2>
        <button onClick={logout}>Logout</button>
      </div>
      {error && <p>{error}</p>}
      <ProjectForm onProjectCreated={fetchProjects} />
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h3 onClick={() => setSelectedProject(project)}>{project.name}</h3>
            <p>{project.description}</p>
            <button onClick={() => deleteProject(project.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {selectedProject && (
        <div>
          <h3>{selectedProject.name} — Tasks</h3>
          <TaskList projectId={selectedProject.id} />
        </div>
      )}
    </div>
  );
}
