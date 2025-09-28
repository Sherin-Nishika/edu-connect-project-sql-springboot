import React from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

import ProfileCard from "../components/ProfileCard";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : {};
  const name = decoded.sub || "Admin";
  const role = decoded.role || "ROLE_ADMIN";

  const adminFeatures = [
    {
      id: 1,
      title: "📋 Manage Users",
      description: "View and control all users on the platform.",
      path: "/admin/manage-users",
      colorClass: "card-green"
    },
    {
      id: 2,
      title: "📊 View Reports",
      description: "Analyze reports and platform performance.",
      path: "/admin/reports",
      colorClass: "card-yellow"
    }
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <h2 className="dashboard-title">👨‍💼 Admin Dashboard</h2>

        <ProfileCard
          name={name}
          email={name}
          role={role.replace("ROLE_", "")}
        />

        <div className="dashboard-cards">
          {adminFeatures.map((feature) => (
            <div
              key={feature.id}
              className={`dashboard-card ${feature.colorClass}`}
              onClick={() => navigate(feature.path)}
            >
              <h5>{feature.title}</h5>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
