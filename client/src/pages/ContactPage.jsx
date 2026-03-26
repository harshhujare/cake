import { useState } from "react";
import Navbar from "../components/Navbar";
import "./ContactPage.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <Navbar />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-title animate-fadeIn">Get in Touch</h1>
          <p className="contact-lead animate-fadeIn">
            We'd love to hear from you! Let's create something sweet together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper animate-slideInLeft">
              <h2 className="section-title">Send us a Message</h2>

              {submitted && (
                <div className="success-message">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Custom Order Inquiry</option>
                    <option value="general">General Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="catering">Catering Request</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us about your cake needs..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-lg">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-wrapper animate-slideInRight">
              <h2 className="section-title">Contact Information</h2>

              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <h3 className="info-title">Visit Us</h3>
                  <p className="info-text">
                    123 Baker Street
                    <br />
                    Sweet City, SC 12345
                    <br />
                    United States
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <h3 className="info-title">Call Us</h3>
                  <p className="info-text">
                    Main: (555) 123-4567
                    <br />
                    Orders: (555) 123-4568
                    <br />
                    Mon - Sat: 8am - 8pm
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-icon">📧</div>
                  <h3 className="info-title">Email Us</h3>
                  <p className="info-text">
                    General: info@sweetdelights.com
                    <br />
                    Orders: orders@sweetdelights.com
                    <br />
                    Support: support@sweetdelights.com
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-icon">⏰</div>
                  <h3 className="info-title">Business Hours</h3>
                  <p className="info-text">
                    Monday - Friday: 8am - 8pm
                    <br />
                    Saturday: 9am - 6pm
                    <br />
                    Sunday: 10am - 4pm
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-section">
                <h3 className="social-title">Follow Us</h3>
                <div className="social-links">
                  <a href="#" className="social-btn">
                    📘 Facebook
                  </a>
                  <a href="#" className="social-btn">
                    📸 Instagram
                  </a>
                  <a href="#" className="social-btn">
                    🐦 Twitter
                  </a>
                  <a href="#" className="social-btn">
                    📌 Pinterest
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2
            className="section-title"
            style={{ textAlign: "center", marginBottom: "1.5rem" }}
          >
            📍 Find Us Here
          </h2>
          <div
            className="map-placeholder"
            style={{
              padding: 0,
              overflow: "hidden",
              borderRadius: "16px",
              height: "400px",
            }}
          >
            <iframe
              title="Sweet Delights Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.315!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjM0IEJha2VyIFN0cmVldCwgTmV3IFlvcmssIE5ZIDEwMDEx!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p
            style={{
              textAlign: "center",
              marginTop: "1rem",
              color: "#888",
              fontSize: "0.9rem",
            }}
          >
            📍 123 Baker Street, Sweet City, SC 12345
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">Sweet Delights</h3>
              <p className="footer-text">
                Making your celebrations sweeter since 2020
              </p>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/cakes">Cakes</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Contact Us</h4>
              <p className="footer-text">
                📧 info@sweetdelights.com
                <br />
                📞 (555) 123-4567
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Sweet Delights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
