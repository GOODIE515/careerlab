import React from "react";
import { FaEnvelope, FaPhone, FaShareAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <div className="logo-title">
            <div className="logo-box">📄</div>
            <h3>Career<span className="blue">PositioningLab</span></h3>
          </div>

          <p className="footer-desc">
            Helping Tech Professionals Win Globally through expert
            application strategies and strategic branding.
          </p>

          <div className="social-icons">
            <div className="icon"><FaEnvelope /></div>
            <div className="icon"><FaPhone /></div>
            <div className="icon"><FaShareAlt /></div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>About Me</li>
            <li>Expertise</li>
            <li>Pricing</li>
            <li>Success Stories</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>✉ henrygoodie71@gmail.com</p>
          <p>💬 WhatsApp Chat</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2024 Career<span className="blue">PositioningLab</span>. All rights reserved.</p>

        <div className="footer-legal">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;