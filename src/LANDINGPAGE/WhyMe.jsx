import React from 'react';

const FeatureItem = ({ icon, title, description }) => (
  <div className="feature-item">
    <div className="icon-container">
      <span className="icon">{icon}</span>
    </div>
    <div className="text-content">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>

  </div>
);

function WhyMe() {
  const features = [
    {
      icon: "🌐",
      title: "Strategic Positioning, Not Just CV Editing",
      description: "I don't just fix grammar; I rebrand you as a top-tier candidate for global roles."
    },
    {
      icon: "⚙️",
      title: "ATS-Optimized Structure",
      description: "Every document is built to pass through modern Applicant Tracking Systems seamlessly."
    },
    {
      icon: "📈",
      title: "Clarity & Impact-Focused Writing",
      description: "Highlighting your achievements using data-driven metrics that impress recruiters."
    },
    {
      icon: "👤",
      title: "Personalized Career Guidance",
      description: "Tailored advice for navigating the unique challenges of the tech job market."
    }
  ];

  return (
    <div className="main-wrapper" id='why'>
      <section className="card-containeer">
        <div className="content-side">
          <h1 className="title">Why Work With Me?</h1>
          <div className="features-list">
            {features.map((f, index) => (
              <FeatureItem key={index} {...f} />
            ))}
          </div>
        </div>
        
        <div className="image-sid">
          <div className="image-fram">
            <img 
              src="./images/Profile.png" 
              alt="Professional Portrait" 
              className="portrait-img"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default WhyMe;