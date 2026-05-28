import { NavLink } from "react-router-dom";
export default function Navbar() {
  <nav className="navbar">
    <div className="nav-brand">Attendance System</div>

    <ul className="nav-links">
      <li>
        <NavLink to="/" end>
          Mark Attendance
        </NavLink>
      </li>

      <li>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </li>

      <li>
        <NavLink to="/students">Students</NavLink>
      </li>
    </ul>
  </nav>;
}
