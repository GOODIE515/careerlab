import React from 'react';
import { PiReadCvLogoFill } from "react-icons/pi";
import { GrOptimize } from "react-icons/gr";
import { FaLinkedin } from "react-icons/fa";
import { FaStreetView } from "react-icons/fa";


const About = () => {
  const services = [
    { label: "ATS Optimization", icon: <GrOptimize /> },
    { label: "CV & Resume Writing", icon: <PiReadCvLogoFill /> },
    { label: "LinkedIn Branding", icon: <FaLinkedin /> },
    { label: "Interview Prep", icon: <FaStreetView /> }
  ];

  return (
    <div className="about-section" id='about'>
      <div className="about-container">
        {/* Left Side: Text and Pills */}
        <div className="content-left">
          <h1 className="main-heading">About Me</h1>
          <p className="intro-text">
            I am a Job Application Specialist focused on helping tech talents 
            stand out in competitive global job markets. My strategies are built 
            around ATS optimization, strategic positioning, and clarity-driven CV writing.
          </p>

          <div className="pills-container">
            {services.map((s, i) => (
              <div key={i} className="service-pill">
                <span className="pill-icon">
                  {s.icon}
                </span>
                <span className="pill-text">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Blue Card */}
        <div className="content-right">
          <div className="blue-card">
            <div className="card-circle-decor"></div>
            <div className="card-inner">
              <h2 className="stat-number">250+</h2>
              <p className="stat-desc">Success Stories Created</p>
              <div className="quote-box">
                <p className="quote-text">
                  "My mission is simple: To ensure that geography is never a barrier to your professional excellence."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;