import React, { useState } from "react";
import { API } from "../api/api";
import "./AdminLogin.css";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/admin/login", { username, password });
      if (res.data === "success") {
        alert("Login Successful!");
        onLogin();
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Error logging in");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-logo">INK PANEL</div>

      <div className="admin-login-card">
        <h2>Admin Console</h2>
        <p className="admin-login-subtitle">
          Secure access to your tattoo studio dashboard.
        </p>

        <div className="admin-input-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter admin username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="admin-input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="admin-login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="admin-login-hint">
          For security, this area is monitored. Authorized staff only.
        </p>
      </div>

      <div className="admin-login-ring admin-ring-1" />
      <div className="admin-login-ring admin-ring-2" />
    </div>
  );
}

export default AdminLogin;
