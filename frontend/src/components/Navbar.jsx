// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let role = null;
  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role?.replace("ROLE_", "").toLowerCase();
    } catch (err) {
      console.error("Token decoding error:", err);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="custom-navbar">
      <div className="nav-logo">🎓 EduConnect</div>
      <div className="nav-links">
        {token && role ? (
          <>
            <span className="role-label">Role: {role}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/" className="login-link">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
