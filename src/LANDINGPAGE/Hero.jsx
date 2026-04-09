import React from 'react';

const Hero = () => {
    return (
        <section className="hero-container" id='home'>
            <div className="hero-content">

                {/* Left Text Section */}
                <div className="text-section">
                    <span className="badge">Global Career Positioning</span>
                    <h1 className="main-title">
                        Land Your Next
                        Remote Job With a
                        CV That <span className="highlight">Gets Interviews</span>
                    </h1>
                    <p className="description">
                        I help tech professionals and Nigerian graduates optimize their CVs,
                        beat ATS filters, and position themselves for global remote opportunities.
                    </p>
                    <div className="button-group">
                        <a
                            href="https://wa.me/2347057578504?text=I%20want%20the%20free%20audit%20for%20my%20CV"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                        >
                            Get a Free CV Audit
                        </a>


                        <a href="https://wa.me/2347057578504?text=I%20want%20to%20book%20a%20consultation%20for%20..."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary">Book Consultation</a>
                    </div>
                </div>

                {/* Right Image Section */}
                <div className="image-section">
                    <div className="image-frame">
                        <img
                            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000"
                            alt="Workspace"
                            className="main-img"
                        />
                        {/* Floating Success Badge */}
                        <div className="floating-card">
                            <div className="icon-circle">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <div className="card-text">
                                <span className="card-label">Interview Callback</span>
                                <span className="card-value">Success rate +85%</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;