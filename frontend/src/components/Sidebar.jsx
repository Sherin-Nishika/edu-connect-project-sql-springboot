import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ role }) {
  const links = {
    admin: [
      { label: "Dashboard", icon: "🏠", url: "/admin" },
      { label: "Manage Users", icon: "🧑‍💼", url: "/admin/users" },
      { label: "Reports", icon: "📊", url: "/admin/reports" },
    ],
    student: [
      { label: "Dashboard", icon: "🏠", url: "/student" },
      { label: "My Courses", icon: "📘", url: "/student/courses" },
      { label: "Progress", icon: "📈", url: "/student/progress" },
    ],
    teacher: [
      { label: "Dashboard", icon: "🏠", url: "/teacher" },
      { label: "Manage Courses", icon: "📚", url: "/teacher/courses" },
      { label: "Student Reports", icon: "📝", url: "/teacher/reports" },
    ],
  };

  const userLinks = links[role] || [];

  return (
    <div className="sidebar">
      <div className="sidebar-header">📘 EduConnect</div>
      <ul className="sidebar-links">
        {userLinks.map((link, idx) => (
          <li key={idx}>
            <Link to={link.url}>
              <span className="icon">{link.icon}</span>
              <span className="label">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
