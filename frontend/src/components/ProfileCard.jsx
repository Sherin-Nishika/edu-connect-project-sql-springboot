// src/components/ProfileCard.jsx
import React from "react";
import "./ProfileCard.css";

function ProfileCard({ name, email, role }) {
  return (
    <div className="profile-card">
      <div className="card-body">
        <h2 className="profile-name">👤 {name}</h2>
        <p className="profile-email">📧 {email}</p>
        <span className="profile-role">{role}</span>
      </div>
    </div>
  );
}

export default ProfileCard;
