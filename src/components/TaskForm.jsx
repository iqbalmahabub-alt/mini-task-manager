import { useEffect, useRef, useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanedTitle = title.trim();

    if (!cleanedTitle) {
      return;
    }

    onAddTask(cleanedTitle);
    setTitle("");
    inputRef.current?.focus();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter a new task"
        aria-label="New task title"
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;