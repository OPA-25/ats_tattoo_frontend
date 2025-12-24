import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AdminGallery from "./components/AdminGallery";
import Gallery from "./components/Gallery";
import TattooPreview from "./components/TattooPreview";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentsBooked from "./components/AppointmentsBooked";
import Contact from "./components/Contact";
import Home from "./components/Home";
import ArtistNavbar from "./components/ArtistNavbar";


function App() {
  // ✅ Read login state from localStorage on first load
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("adminAuth") === "true";
  });

  // ✅ On login → save to localStorage
  const handleLogin = () => {
    localStorage.setItem("adminAuth", "true");
    setIsLoggedIn(true);
  };

  // ✅ On logout → remove from localStorage
  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsLoggedIn(false);
  };

  return (
    <Router>

      {/* ✅ Show Navbar only when admin is logged in */}
      {isLoggedIn && <Navbar onLogout={handleLogout} />}

      <Routes>

        {/* Login Route */}
        <Route
          path="/"
          element={
            isLoggedIn
              ? <Navigate to="/admindashboard" />
              : <AdminLogin onLogin={handleLogin} />
          }
        />

        {/* Protected Admin Dashboard */}
        <Route
          path="/admindashboard"
          element={
            isLoggedIn
              ? <AdminDashboard />
              : <Navigate to="/" />
          }
        />

        {/* Protected Admin Gallery Upload */}
        <Route
          path="/admin/gallery"
          element={
            isLoggedIn
              ? <AdminGallery />
              : <Navigate to="/" />
          }
        />

        {/* Public Gallery Page */}
        <Route
          path="/gallery"
          element={<Gallery />}
        />

         <Route
          path="/tattoopreview"
          element={<TattooPreview />}
        />

        <Route
          path="/appointmentform"
          element={<AppointmentForm />}
        />

        <Route
          path="/appointmentsbooked"
          element={<AppointmentsBooked />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

         <Route
          path="/home"
          element={<Home />}
        />

        {/* Optional: 404 Not Found */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </Router>
  );
}

export default App;
