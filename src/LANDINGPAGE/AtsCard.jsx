import React from "react";

const AtsCard = () => {

  const whatsappNumber = "2347057578504"; // replace with your WhatsApp number
  const message = "I am coming from your website, I want your free CV review.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="card-container">
      <div className="ats-card">

        {/* Icon */}
        <div className="icon-wrapper">
          <div className="download-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <polyline points="8 12 12 16 16 12" />
              <line x1="12" y1="8" x2="12" y2="16" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <h1 className="card-title">
          Free CV/RESUME Review
        </h1>

        <p className="card-subtitle">
          Click the button below to send your CV/RESUME for a free professional review.
        </p>

        {/* WhatsApp Button */}
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="download-btn"
        >
          Send Your CV
        </a>

      </div>
    </div>
  );
};

export default AtsCard;