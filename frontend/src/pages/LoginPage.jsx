import React, { useState } from "react";
import { login } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "../styles/LoginPage.css";

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      const token = res.data.access_token;
      localStorage.setItem("token", token);
      const decoded = jwtDecode(token);
      const role = decoded.role;

      if (role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");
      } else if (role === "ROLE_STUDENT") {
        navigate("/student/dashboard");
      } else if (role === "ROLE_TEACHER") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/unauthorized");
      }
    } catch (err) {
      alert("Login failed. Check credentials.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">🎓 EduConnect Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        <div className="demo-credentials">
          Demo: <b>admin@mail.com</b> / <b>password</b>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
