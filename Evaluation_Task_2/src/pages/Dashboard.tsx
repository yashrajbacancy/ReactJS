import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
type Task = {
  id: string;
  task: string;
};
function Dashboard() {
  const [isEdit, setIsEdit] = useState(false);
  const [task, setTask] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.setItem("name", "");
    navigate("/login");
  };

  const handleAddTask = () => {
    const newTask = { id: Date.now(), task: input };
    setTask((prev) => [...prev, newTask]);
    setInput("");
    setIsEdit(false);
  };
  const removeTask = (id: string) => {
    setTask((prev) => prev.filter((t) => t.id !== id));
  };
  const editTask = (task: Task) => {
    setIsEdit((prev) => true);
    removeTask(task.id);
    setInput(task.task);
  };
  const handleView = (t: Task) => {
    navigate(`/task/${t.id}`);
  };
  return (
    <>
      <button onClick={handleLogout}>Logout</button>

      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>

        {task.map((t) => (
          <div>
            <h4>{t.task}</h4>
            <button onClick={() => removeTask(t.id)}>Remove Task</button>
            <button onClick={() => editTask(t)}>Edit Task</button>
            <button onClick={() => handleView(t)}>View</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
