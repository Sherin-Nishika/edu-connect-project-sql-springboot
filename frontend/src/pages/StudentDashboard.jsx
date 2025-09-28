import React from "react";
import { jwtDecode } from "jwt-decode";
import ProfileCard from "../components/ProfileCard";
import QuickLinks from "../components/QuickLinks";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./StudentDashboard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function StudentDashboard() {
  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : {};
  const email = decoded.sub || "student@gmail.com";
  const role = decoded.role || "ROLE_STUDENT";

  const rawName = email.split("@")[0].replace(/[0-9]/g, "");
  const name = rawName
    .split(/[\.\-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const links = [
    { label: "📚 Assignments", url: "/student/assignments" },
    { label: "📈 Grades", url: "/student/grades" },
  ];

  const courseData = [
    { name: "Math", progress: 85 },
    { name: "Science", progress: 70 },
    { name: "History", progress: 90 },
  ];

  const chartData = {
    labels: courseData.map(c => c.name),
    datasets: [
      {
        label: "Progress (%)",
        data: courseData.map(c => c.progress),
        backgroundColor: "#fcd34d",
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        labels: {
          color: "#ffffff", // White legend labels
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#ffffff", // X-axis labels
        },
      },
      y: {
        ticks: {
          color: "#ffffff", // Y-axis labels
        },
      },
    },
  };

  return (
    <div className="student-dashboard-container">
      <h2 className="student-title">🎓 Welcome, {name}!</h2>

      <div className="student-dashboard-cards">
        <div className="student-left">
          <ProfileCard name={name} email={email} role={role.replace("ROLE_", "")} />
          <div className="progress-chart">
            <h4>📊 Progress Overview</h4>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="student-right">
          <QuickLinks links={links} />
          <div className="my-courses">
            <h4>📘 My Courses</h4>
            <ul>
              {courseData.map((course, idx) => (
                <li key={idx}>{course.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
