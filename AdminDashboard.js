// AdminDashboard.js
// Purpose: Admin control panel using Ink Studio dark neon theme

import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import "./ArtistNavbar"


function AdminDashboard() {
  const navigate = useNavigate();

  return (


    <div>
      
    <div className="ink-page">

      {/* ================= TOP DASHBOARD WIDGETS ================= */}
      <div className="ink-dashboard">

        
       
      </div>

      {/* ================= CENTER TIMELINE ================= */}
      <div className="ink-header">
        <h1>ADMIN DASHBOARD</h1>
        <p>Manage everything through ink</p>
      </div>

      <div className="ink-timeline">

        <div className="ink-row left">
          <div
            className="ink-card clickable"
            onClick={() => navigate("/admin/gallery")}
          >
            <h3>Gallery Management</h3>
            <p>Upload & manage tattoo images</p>
          </div>
          <span className="ink-dot"></span>
        </div>

        <div className="ink-row right">
          <span className="ink-dot"></span>
          <div
            className="ink-card clickable"
            onClick={() => navigate("/appointmentsbooked")}
          >
            <h3>Appointments</h3>
            <p>View customer booking requests</p>
          </div> 
        </div>

        <div className="ink-row left">
          <div
            className="ink-card clickable"
            onClick={() => navigate("/contact")}
          >
            <h3>Artists</h3>
            <p>Manage tattoo artist profiles</p>
          </div>
          <span className="ink-dot"></span>
        </div>

        <div className="ink-row right">
          <span className="ink-dot"></span>
          <div
            className="ink-card clickable"
            onClick={() => navigate("/admin/content")}
          >
            <h3>Website Content</h3>
            <p>Edit About, Contact & pages</p>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}

export default AdminDashboard;
