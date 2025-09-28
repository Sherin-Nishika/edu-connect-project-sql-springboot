import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import Unauthorized from "./pages/Unauthorized";

import ManageUsers from "./pages/ManageUsers";
import ViewReports from "./pages/ViewReports";
import AssignmentsPage from "./pages/AssignmentsPage";
import GradesPage from "./pages/GradesPage";

// 👉 Newly added imports for teacher routes
import TeacherAssignments from "./components/TeacherAssignments";
import StudentReports from "./components/StudentReports";
import Schedule from "./components/Schedule";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoginPage />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-users" element={<ManageUsers />} />
        <Route path="/admin/reports" element={<ViewReports />} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/assignments" element={<AssignmentsPage />} />
        <Route path="/student/grades" element={<GradesPage />} />

        {/* Teacher Routes */}
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/assignments" element={<TeacherAssignments />} />
        <Route path="/teacher/reports" element={<StudentReports />} />
        <Route path="/teacher/schedule" element={<Schedule />} />

        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App;
