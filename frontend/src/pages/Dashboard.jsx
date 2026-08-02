import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

const StatCard = ({ label, value, accent }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
    <p className="text-sm text-gray-500">{label}</p>
    <p className={`text-3xl font-bold mt-1 ${accent}`}>{value}</p>
  </div>
);

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, notesRes] = await Promise.all([
          api.get("/tasks"),
          api.get("/notes"),
        ]);
        setTasks(tasksRes.data);
        setNotes(notesRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const todo = tasks.filter((t) => t.status === "todo").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const done = tasks.filter((t) => t.status === "done").length;

  const recentTasks = [...tasks].slice(0, 5);

  if (loading) {
    return <div className="p-8 text-gray-400 text-sm">Loading dashboard...</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Dashboard</h1>
      <p className="text-gray-500 text-sm mb-6">Here's an overview of your workspace</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Tasks" value={tasks.length} accent="text-gray-800" />
        <StatCard label="To Do" value={todo} accent="text-gray-500" />
        <StatCard label="In Progress" value={inProgress} accent="text-amber-500" />
        <StatCard label="Completed" value={done} accent="text-green-600" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-800">Recent Tasks</h2>
            <Link to="/tasks" className="text-sm text-primary-600 font-medium">View all</Link>
          </div>
          {recentTasks.length === 0 ? (
            <p className="text-sm text-gray-400">No tasks yet. Create your first one!</p>
          ) : (
            <ul className="space-y-2">
              {recentTasks.map((t) => (
                <li key={t._id} className="flex items-center justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                  <span className="text-gray-700">{t.title}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      t.status === "done"
                        ? "bg-green-50 text-green-600"
                        : t.status === "in-progress"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {t.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-800">Recent Notes</h2>
            <Link to="/notes" className="text-sm text-primary-600 font-medium">View all</Link>
          </div>
          {notes.length === 0 ? (
            <p className="text-sm text-gray-400">No notes yet. Jot something down!</p>
          ) : (
            <ul className="space-y-2">
              {notes.slice(0, 5).map((n) => (
                <li key={n._id} className="text-sm py-2 border-b border-gray-50 last:border-0">
                  <span className="text-gray-700 font-medium">{n.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
