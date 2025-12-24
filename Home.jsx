import React, { useEffect, useState } from "react";
import "./Home.css";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


import AppointmentForm from "./AppointmentForm";


function Home({ onBookNow, onViewGallery, onContact }) {
  const [galleryImages, setGalleryImages] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/admin/gallery/all")
      .then((res) => setGalleryImages(res.data.slice(0, 12))) // top 12 images
      .catch((err) => console.error(err));
  }, []);

  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Sketch");


  const testimonials = [
    {
      text: "Clean lines, healed perfect! 🔥 Best decision ever.",
      author: "Priya S., Raipur",
      avatar: "P"
    },
    {
      text: "Professional piercing experience. Sterile setup, no pain!",
      author: "Rohan K.",
      avatar: "R"
    },
    {
      text: "Custom design exactly as I envisioned. Healed beautifully.",
      author: "Neha M.",
      avatar: "N"
    },
    {
      text: "AI preview helped me visualize perfectly. 10/10 recommend!",
      author: "Vikram S.",
      avatar: "V"
    }
  ];

  const filteredImages = galleryImages.filter(img =>
    activeFilter === "All" || img.category === activeFilter
  );

  return (

    <div>
      


      <div className="home-page">
        {/* Smoke glows */}
        <div className="home-smoke smoke-1"></div>
        <div className="home-smoke smoke-2"></div>
        <div className="home-smoke smoke-3"></div>

        {/* Header */}
        <header className="home-header">
          <div className="home-logo-wrap">
            <div className="home-logo-mark">⚡</div>
            <div className="home-logo-text">
              <span className="logo-main">ATS TATTOO STUDIO</span>
              <span className="logo-sub">Raipur • Custom Ink • Piercing</span>
            </div>
          </div>
          <nav className="home-nav">
            <button onClick={() => navigate("/gallery")}>
              Gallery
            </button>
            <button onClick={() => navigate("/appointmentform")}>
              Book
            </button>

            <button onClick={() => navigate("/contact")}>
              Find Us
            </button>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-left">
            <div className="hero-pill">Custom Tattoos • Piercing • Sketches</div>
            <h1>First <span>ink</span> impression<br />that stays legendary.</h1>
            <p className="hero-sub">
              ATS Tattoo Studio blends clean, precise linework with strict hygiene,
              AI previews, and designs drawn only for your skin.
            </p>
            <div className="hero-actions">

              <button className="hero-btn primary" onClick={() => navigate("/appointmentform")}>
                Book appointment
              </button>
              <button className="hero-btn ghost" onClick={() => navigate("/gallery")}>
                View healed work →
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Healed tattoos</span>
              </div>
              <div className="stat">
                <span className="stat-number">4.9</span>
                <span className="stat-label">Client rating</span>
              </div>
              <div className="stat">
                <span className="stat-number">0</span>
                <span className="stat-label">Compromise on hygiene</span>
              </div>
            </div>
            <div className="today-status">
              <div className="status-dot"></div>
              <div className="status-text">
                <span className="status-title">Today's Studio Status</span>
                <span className="status-line">Walkins open till 7:30 PM • Appointments till 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Services cards */}
          <div className="hero-right">
            <h3 className="services-title">What we do best</h3>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">🖋️</div>
                <div>
                  <h4>Tattoo</h4>
                  <p>From fine‑line to bold blackwork with clean, deep blacks.</p>
                </div>
              </div>
              <div className="service-card">
                <div className="service-icon">💎</div>
                <div>
                  <h4>Piercing</h4>
                  <p>Single‑use needles, sterile setup, and jewelry guidance.</p>
                </div>
              </div>
              <div className="service-card">
                <div className="service-icon">✏️</div>
                <div>
                  <h4>Sketch</h4>
                  <p>Custom concept art before you commit to the needle.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Promotions Banner */}
        <div className="promo-banner">
          <h3>🎉 First Tattoo Special</h3>
          <p>10% off consultations this week! Limited spots available.</p>
          <button className="promo-btn" onClick={() => navigate("/appointmentform")}>Book Now</button>
        </div>

        {/* Social rail */}
        <div className="social-rail">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">WA</a>
        </div>

        {/* Gallery Preview Section */}
        <section className="home-section">
          <div className="section-head">
            <h2>Featured work</h2>
            <button className="section-link" onClick={() => navigate("/gallery")}>View full gallery</button>
          </div>

          {/* Styles Filter */}
          <div className="styles-filter">
            <button
              className={`filter-btn ${activeFilter === "All" ? "active" : ""}`}
              onClick={() => setActiveFilter("All")}
            >
              All
            </button>
            <button
              className={`filter-btn ${activeFilter === "Tattoo" ? "active" : ""}`}
              onClick={() => setActiveFilter("Tattoo")}
            >
              Tattoo
            </button>
            <button
              className={`filter-btn ${activeFilter === "Sketch" ? "active" : ""}`}
              onClick={() => setActiveFilter("Sketch")}
            >
              Sketch
            </button>
            <button
              className={`filter-btn ${activeFilter === "Piercing" ? "active" : ""}`}
              onClick={() => setActiveFilter("Piercing")}
            >
              Piercing
            </button>
          </div>

          <div className="section-gallery">
            <div className="gallery-preview">
              {filteredImages.length === 0 ? (
                <p className="gallery-empty">
                  Gallery loading… add pieces from the admin panel.
                </p>
              ) : (
                filteredImages.map((img) => (
                  <div key={img.id} className="gallery-thumb" onClick={onViewGallery}>
                    <img
                      src={`data:image/jpeg;base64,${img.base64Image}`}
                      alt={img.title}
                    />
                    <div className="thumb-info">
                      <span>{img.title || "Untitled"}</span>
                      <small>{img.category}</small>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="home-section testimonials-section">
          <div className="section-head">
            <h2>What clients say</h2>
          </div>
          <div className="testimonials-carousel">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-text">"{testimonial.text}"</div>
                <div className="testimonial-author">— {testimonial.author}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Artist Section */}
        <section className="home-section artist-section">
          <div className="artist-card">
            <div className="artist-avatar">AG</div>
            <div className="artist-text">
              <h2>Meet the artist</h2>
              <p>
                ...... leads ATS Tattoo Studio with a focus on clean linework,
                bold composition, and pieces that are drawn for the client—not
                copied from the internet.
              </p>
              <p>
                From first sketch to final wipe, every session is planned around
                your skin type, placement, and how the tattoo will heal in the
                next 5–10 years.
              </p>
              <div className="artist-metrics">
                <div>
                  <span className="metric-number">4</span>
                  <span className="metric-label">Years tattooing</span>
                </div>
                <div>
                  <span className="metric-number">300+</span>
                  <span className="metric-label">Custom designs</span>
                </div>
                <div>
                  <span className="metric-number">100%</span>
                  <span className="metric-label">Single-use setup</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="home-section process-section">
          <h2>How your session flows</h2>
          <div className="process-steps">
            <div className="step">
              <span className="step-number">01</span>
              <h4>Consult</h4>
              <p>Share your idea, placement, and budget in studio or online.</p>
            </div>
            <div className="step">
              <span className="step-number">02</span>
              <h4>Design</h4>
              <p>We sketch concepts and show you AI previews on your skin.</p>
            </div>
            <div className="step">
              <span className="step-number">03</span>
              <h4>Ink</h4>
              <p>Fully wrapped station, single‑use needles, and calm pacing.</p>
            </div>
            <div className="step">
              <span className="step-number">04</span>
              <h4>Aftercare</h4>
              <p>Bandage, product suggestions, and healing check‑ins.</p>
            </div>
          </div>
        </section>

        {/* Floating buttons */}
        <button className="chat-teaser" onClick={onContact}>
          💬
        </button>
        <Link to="/appointmentform" className="floating-book">
          Book Now
        </Link>

      </div>
    </div>
  );
}

export default Home;
