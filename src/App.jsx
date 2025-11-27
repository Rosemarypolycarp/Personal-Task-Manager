import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [taskText, setTaskText] = useState("");
  const [priority, setPriority] = useState("Easy");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mytasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("mytasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskText,
      priority: priority,
    };

    setTasks([newTask, ...tasks]);
    setTaskText("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* HEADER */}
      <header className="header">
        <h1>My Tasks</h1>
        <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>
          Dark Mode
        </button>
      </header>

      {/* INPUT SECTION */}
      <div className="task-input">
        <input
          type="text"
          placeholder="Enter task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Easy</option>
          <option>Normal</option>
          <option>Hard</option>
          <option>Urgent</option>
        </select>

        <button className="add-btn" onClick={addTask}>Add Task</button>
      </div>

      {/* TASK DISPLAY */}
      <div className="task-container">
        {tasks.length === 0 ? (
          <p className="empty-text">No tasks yet...</p>
        ) : (
          tasks.map((task) => (
            <div className="task-card" key={task.id}>
              <div>
                <h3>{task.title}</h3>
                <span className="tag">{task.priority}</span>
              </div>

              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
