import { useState } from "react";
import api from "../../api/axios";

export default function TaskForm({ projectId, onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/tasks", {
        title,
        description,
        status,
        projectId,
      });
      setTitle("");
      setDescription("");
      setStatus("TODO");
      setError("");
      onTaskCreated();
    } catch (err) {
      setError("Failed to create task.");
    }
  };

  return (
    <div>
      <h4>New Task</h4>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="TODO">Todo</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
        <button type="submit">Create Task</button>
      </form>
    </div>
  );
}
