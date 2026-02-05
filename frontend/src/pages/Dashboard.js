import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [msg, setMsg] = useState("");

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));

    if (!data.title || !data.description) {
      setMsg("Title & description required");
      return;
    }

    await API.post("/tasks", data);
    e.target.reset();
    setMsg(" Task added");
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Dashboard</h2>

      <form onSubmit={addTask} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <input name="title" placeholder="Title" className="input" />
        <input name="description" placeholder="Description" className="input" />
        <button className="btn-purple">Add</button>
      </form>

      {msg && <p className="text-sm mb-3">{msg}</p>}

      {tasks.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks yet</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((t) => (
            <li
              key={t._id}
              className="p-3 border rounded bg-gray-50"
            >
              <div className="font-semibold">{t.title}</div>
              <div className="text-sm text-gray-600">
                {t.description}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
