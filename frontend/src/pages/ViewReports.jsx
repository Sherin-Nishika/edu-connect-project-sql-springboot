import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title } from "chart.js";
import "./ViewReports.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title);

function ViewReports() {
  const chartData = {
    labels: ["Students", "Teachers", "Admins"],
    datasets: [
      {
        label: "User Count",
        data: [80, 20, 5],
        backgroundColor: ["#4bc0c0", "#ffcd56", "#36a2eb"],
      },
    ],
  };

  return (
    <div className="report-container">
      <h2>📊 Reports</h2>

      <div className="stat-cards">
        <div className="stat-card">👨‍🎓 Total Students: 80</div>
        <div className="stat-card">👩‍🏫 Total Teachers: 20</div>
        <div className="stat-card">🛠️ Total Admins: 5</div>
      </div>

      <div className="chart-box">
        <Bar data={chartData} />
      </div>
    </div>
  );
}

export default ViewReports;
