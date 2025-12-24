import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenNib,
  faCalendarAlt,
  faEnvelope,
  faHome,
  fa1,
  faAreaChart,
  faEye,
} from "@fortawesome/free-solid-svg-icons";

function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <NavLink
        to="/admindashboard"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faHome} /> Dashboard
      </NavLink>


       <NavLink
        to="/home"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faHome} /> Home
      </NavLink>

      <NavLink
        to="/gallery"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faPenNib} /> Gallery
      </NavLink>

      <NavLink
        to="/tattoopreview"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faEye} /> Tattoo Visualizer
      </NavLink>

      <NavLink
        to="/appointmentform"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faCalendarAlt} /> Appointment
      </NavLink>
      {/* <NavLink
        to="/appointmentform"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faCalendarAlt} /> Appointments
      </NavLink> */}

      <NavLink
        to="/contact"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FontAwesomeIcon icon={faEnvelope} /> Contact
      </NavLink>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
