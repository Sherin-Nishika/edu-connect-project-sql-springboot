import React from "react";

function Dashboard() {
  const token = localStorage.getItem("token");

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      {token ? (
        <div className="alert alert-success">
          Welcome to the EduConnect Dashboard!
        </div>
      ) : (
        <div className="alert alert-danger">
          ❌ Access Denied. Please log in.
        </div>
      )}
    </div>
  );
}

export default Dashboard;
