import { useState } from 'react'
import './App.css'

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (task === "") return; 

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (indexToDelete: number) => {
    setTasks(
      tasks.filter((_, index) => index !== indexToDelete)
    );
  }

  return (
    <div>
      <h1>Task Manager</h1>

      <input
      type="text"
      placeholder="Enter task"
      value={task}
      onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <h2>Task List</h2>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            {item}

        <button onClick={() => deleteTask(index)}>
          Delete
        </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
