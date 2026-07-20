import { NavLink } from "react-router";
import { useTheme } from "../context/ThemeContext.jsx";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <h1>Task Manager</h1>

      <div className="nav-actions">
        <NavLink to="/" className={getLinkClass} end>
          Tasks
        </NavLink>

        <NavLink to="/about" className={getLinkClass}>
          About
        </NavLink>

        <button
          type="button"
          className="theme-button"
          onClick={toggleTheme}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;