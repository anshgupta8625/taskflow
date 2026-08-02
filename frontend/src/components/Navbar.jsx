import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      location.pathname === path
        ? "bg-primary-500 text-white"
        : "text-gray-600 hover:bg-primary-50"
    }`;

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-8">
        <span className="text-xl font-bold text-primary-600">TaskFlow</span>
        <div className="flex gap-2">
          <Link to="/" className={linkClass("/")}>Dashboard</Link>
          <Link to="/tasks" className={linkClass("/tasks")}>Tasks</Link>
          <Link to="/notes" className={linkClass("/notes")}>Notes</Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-500">Hi, {user.name}</span>
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-gray-600 hover:text-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
