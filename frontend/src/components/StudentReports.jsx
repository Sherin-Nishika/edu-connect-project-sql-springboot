import React from "react";
import "./TeacherSection.css";

const students = [
  { name: "Sherin Nishika", grade: "A", attendance: "92%" },
  { name: "Shefin Iden", grade: "B+", attendance: "88%" },
  { name: "Hannah Joe", grade: "A+", attendance: "95%" }
];

const StudentReports = () => {
  return (
    <div className="teacher-section">
      <h2 className="section-title">📈 Student Reports</h2>
      {students.map((student, index) => (
        <div className="student-card" key={index}>
          <div className="student-info">
            <div className="avatar">{student.name.charAt(0)}</div>
            <div className="details">
              <div className="name">{student.name}</div>
            </div>
          </div>
          <div>
            <span className="grade-badge">Grade: {student.grade}</span>
            <span className="attendance-badge">
              Attendance: {student.attendance}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentReports;
