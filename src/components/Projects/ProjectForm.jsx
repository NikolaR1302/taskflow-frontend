import { useState } from "react";
import api from "../../api/axios";

export default function ProjectForm({ onProjectCreated }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/projects", { name, description });
      setName("");
      setDescription("");
      onProjectCreated();
    } catch (err) {
      setError("Failed to create project.");
    }
  };

  return (
    <div>
      <h3>New Project</h3>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Create Project</button>
      </form>
    </div>
  );
}
