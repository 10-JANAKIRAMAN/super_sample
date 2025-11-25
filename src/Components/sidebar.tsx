import { NavLink } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <img
          src="123.jpeg"
          alt="logo"
          className="sidebar-logo"
        />
        <div className="sidebar-brand">SuperSample</div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Dashboard
        </NavLink>
        <NavLink to="/posts" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
          Posts
        </NavLink>
      </nav>

      <div className="sidebar-footer">© SuperSample</div>
    </aside>
  );
}
