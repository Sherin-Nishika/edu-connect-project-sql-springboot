// src/components/TeacherDashboard.jsx
import ProfileCard from '../components/ProfileCard';
import QuickLinks from '../components/QuickLinks';
// src/components/TeacherDashboard.jsx
import React from "react";

import "./TeacherDashboard.css";

const teacherLinks = [
  { label: "📄 Assignments", url: "/teacher/assignments" },
  { label: "📊 Student Reports", url: "/teacher/reports" },
  { label: "🗓️ Schedule", url: "/teacher/schedule" },
];

const TeacherDashboard = () => {
  return (
    <div className="teacher-dashboard-container">
      <h2 className="teacher-dashboard-title">👩‍🏫 Teacher Dashboard</h2>

      <div className="teacher-dashboard-content">
        <ProfileCard
          name="Teacher One"
          email="teacher@mail.com"
          role="ROLE_TEACHER"
        />

        <QuickLinks links={teacherLinks} />
      </div>
    </div>
  );
};

export default TeacherDashboard;

