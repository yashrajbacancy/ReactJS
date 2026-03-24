import React, { useCallback, useMemo, useState } from "react";
import "./App.css";

function App() {
  const [checked, setChecked] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  type Task = {
    id: number;
    title: string;
    isCompleted: boolean;
  };

  const [tasks, setTasks] = useState<Task[]>([]);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => (checked ? t.isCompleted : true));
  }, [checked, tasks]);

  const pendingTasks = useMemo(() => {
    return tasks.filter((t) => !t.isCompleted);
  }, [tasks]);

  const completedTasks = useMemo(() => {
    return tasks.filter((t) => t.isCompleted);
  }, [tasks]);

  // Add task
  const handleTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      isCompleted: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setNewTaskTitle("");
  };

  // Delete task
  const handleDelete = useCallback((id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Toggle complete
  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };

  return (
    <div className="app">
      <h1 className="title">ToDo App</h1>

      <div className="input-section">
        <input
          className="task-input"
          type="text"
          value={newTaskTitle}
          placeholder="Add a new task..."
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleTask()}
        />
        <button className="add-btn" onClick={handleTask}>
          Add
        </button>
      </div>

      <div className="filter">
        <span className="filter-label">
          {checked ? "Show All" : "Show Completed"}
        </span>

        <label className="switch">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <span className="slider"></span>
        </label>
      </div>

      <div className="task-list">
        {filteredTasks.map((task) => (
          <div key={task.id} className="task-item">
            <div className="task-left">
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => toggleTask(task.id)}
              />
              <p className={task.isCompleted ? "completed" : ""}>
                {task.title}
              </p>
            </div>

            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        ))}
      </div>

      <h2 className="section-title">Pending Tasks</h2>
      <div className="task-list">
        {pendingTasks.map((task) => (
          <div key={task.id} className="task-item">
            <p>{task.title}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">Completed Tasks</h2>
      <div className="task-list">
        {completedTasks.map((task) => (
          <div key={task.id} className="task-item">
            <p className="completed">{task.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
