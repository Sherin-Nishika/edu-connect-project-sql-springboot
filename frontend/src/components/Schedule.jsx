import React from "react";
import "./TeacherSection.css";

const schedule = [
  { time: "9:00 AM", event: "Class 10 Maths" },
  { time: "11:00 AM", event: "Class 9 Science" },
  { time: "2:00 PM", event: "Staff Meeting" }
];

const Schedule = () => {
  return (
    <div className="teacher-section">
      <h2 className="section-title">📅 Schedule</h2>
      {schedule.map((slot, index) => (
        <div className="student-card" key={index}>
          <div className="student-info">
            <div className="avatar">⏰</div>
            <div className="details">
              <div className="name">{slot.event}</div>
              <div style={{ fontSize: "14px", color: "#666" }}>{slot.time}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Schedule;
