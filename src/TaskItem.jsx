export default function TaskItem({ task, onToggleDone, onDelete }) {
  return (
    <div className={`task-card ${task.done ? "done" : ""}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p className="priority">Priority: {task.priority}</p>

      <button onClick={() => onToggleDone(task.id)}>
        {task.done ? "Undo" : "Done"}
      </button>

      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}
