import React from "react";
import "./TeacherSection.css";

const assignments = [
  { subject: "Maths", title: "Chapter 2 sums", due: "Aug 4, 2025" },
  { subject: "Science", title: "Cell Structure Homework", due: "Aug 6, 2025" },
  { subject: "History", title: "World War II Essay", due: "Aug 8, 2025" }
];

const TeacherAssignments = () => {
  return (
    <div className="teacher-section">
      <h2 className="section-title">📘 Teacher Assignments</h2>
      {assignments.map((assignment, index) => (
        <div className="student-card" key={index}>
          <div className="student-info">
            <div className="avatar">{assignment.subject.charAt(0)}</div>
            <div className="details">
              <div className="name">{assignment.title}</div>
              <div style={{ fontSize: "14px", color: "#666" }}>{assignment.subject}</div>
            </div>
          </div>
          <div>
            <span className="attendance-badge">Due: {assignment.due}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeacherAssignments;
