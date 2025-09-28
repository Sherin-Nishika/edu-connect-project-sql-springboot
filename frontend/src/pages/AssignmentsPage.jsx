import React, { useEffect, useState } from "react";
import "../pages/AssignmentsPage.css";

function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/assignments")
      .then((response) => response.json())
      .then((data) => setAssignments(data))
      .catch((error) => console.error("Error fetching assignments:", error));
  }, []);

  return (
    <div className="assignments-container">
      <h2 className="assignments-heading">📚 Your Assignments</h2>

      <div className="assignments-card">
        <table className="assignments-table">
          <thead>
            <tr>
              <th>📘 Subject</th>
              <th>📄 Title</th>
              <th>🗓️ Due Date</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a, index) => (
              <tr key={index}>
                <td>{a.subject}</td>
                <td>{a.title}</td>
                <td>{a.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssignmentsPage;
