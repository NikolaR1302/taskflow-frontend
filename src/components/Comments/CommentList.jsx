import { useState, useEffect } from "react";
import api from "../../api/axios";

export default function CommentList({ taskId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComments();
  }, [taskId]);

  const fetchComments = async () => {
    setError("");
    try {
      const response = await api.get(`/api/comments/task/${taskId}`);
      setComments(response.data);
    } catch (err) {
      setError("Failed to load comments.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await api.post("/api/comments", { content, taskId });
      setContent("");
      setError("");
      fetchComments();
    } catch (err) {
      setError("Failed to post comment.");
    }
  };

  return (
    <div>
      <h4>Comments</h4>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id}>
            <p>{comment.content}</p>
            <small>{comment.username}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
