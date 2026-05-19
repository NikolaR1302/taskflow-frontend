import { useState, useEffect } from "react";
import api from "../../api/axios";
import TaskForm from "./TaskForm";

export default function TaskList({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const fetchTasks = async () => {
    setError("");
    try {
      const response = await api.get(`/api/tasks/project/${projectId}`);
      setTasks(response.data);
    } catch (err) {
      setError("Failed to load tasks.");
    }
  };

  const deleteTask = async (taskId) => {
    setError("");
    try {
      await api.delete(`/api/tasks/${taskId}`);
      fetchTasks();
    } catch (err) {
      setError("Failed to delete task.");
    }
  };

  return (
    <div>
      <h3>Tasks</h3>
      {error && <p>{error}</p>}
      <TaskForm projectId={projectId} onTaskCreated={fetchTasks} />
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
