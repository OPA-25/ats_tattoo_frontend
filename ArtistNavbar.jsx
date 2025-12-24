import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ArtistNavbar.css";

function ArtistNavbar() {
  const [activeNav, setActiveNav] = useState("AdminDashboard");
  const navigate = useNavigate();

  return (
    <div className="artist-navbar">
      <div className="artist-navbar-left">
        <span
  className={`artist-nav-item ${activeNav === "AdminDashboard" ? "active" : ""}`}
  onClick={() => {
    setActiveNav("AdminDashboard");
    navigate("/admin/dashboard");
  }}
>
  ✏️ Dashboard
</span>

<span
  className={`artist-nav-item ${activeNav === "Home" ? "active" : ""}`}
  onClick={() => {
    setActiveNav("Home");
    navigate("/Home");
  }}
>
  🖋️ Home
</span>

        <span
          className={`artist-nav-item ${activeNav === "Piercing" ? "active" : ""}`}
          onClick={() => setActiveNav("Piercing")}
        >
          💎 Piercing
        </span>

        <span className="artist-divider">|</span>

        <span className="artist-tagline">
          Passion over patterns. Art over copies.
        </span>
      </div>

      <div className="artist-navbar-right">
        <button onClick={() => navigate("/appointmentform")}>
          Book Session
        </button>
      </div>
    </div>
  );
}

export default ArtistNavbar;
