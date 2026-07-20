function TaskItem({ task, onToggle }) {
  return (
    <li
      className={`task-item ${task.completed ? "completed" : ""}`}
      onClick={() => onToggle(task.id)}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        onClick={(event) => event.stopPropagation()}
        aria-label={`Mark ${task.title} as complete`}
      />

      <span>{task.title}</span>
    </li>
  );
}

export default TaskItem;