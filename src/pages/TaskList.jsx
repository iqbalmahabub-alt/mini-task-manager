import { useEffect, useRef, useState } from "react";
import TaskForm from "../components/TaskForm.jsx";
import TaskItem from "../components/TaskItem.jsx";

const API_URL =
  "https://jsonplaceholder.typicode.com/todos?_limit=5";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const taskCountRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Could not load tasks.");
        }

        const data = await response.json();
        setTasks(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTasks();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (taskCountRef.current) {
      taskCountRef.current.innerText =
        `Total tasks: ${tasks.length}`;
    }
  }, [tasks]);

  const addTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((currentTasks) => [
      ...currentTasks,
      newTask,
    ]);
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  };

  return (
    <section className="task-card">
      <h2>My Tasks</h2>

      <p className="subtitle">
        Add a task or click a task to complete it.
      </p>

      <TaskForm onAddTask={addTask} />

      <p ref={taskCountRef} className="task-count">
        Total tasks: 0
      </p>

      {loading && (
        <p className="status">Loading tasks...</p>
      )}

      {error && (
        <p className="status error">{error}</p>
      )}

      {!loading && !error && tasks.length === 0 && (
        <p className="status">No tasks available.</p>
      )}

      {!loading && !error && tasks.length > 0 && (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;