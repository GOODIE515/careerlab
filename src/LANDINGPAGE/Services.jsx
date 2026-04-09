import React from 'react';

const services = [
    {
        title: "CV Optimization & Rewrite",
        description: "Full rewrite focused on high-impact metrics and keyword density for ATS success.",
        icon: "📄" // Replace with Lucide-react or FontAwesome icons if preferred
    },
    {
        title: "LinkedIn Profile Revamp",
        description: "Optimize your profile for visibility and attract recruiters while you sleep.",
        icon: "💼"
    },
    {
        title: "Interview Coaching",
        description: "One-on-one sessions to master the art of technical and cultural interviews.",
        icon: "🎙️"
    },
    {
        title: "Remote Job Positioning",
        description: "Strategic guidance to land global opportunities from anywhere in the world.",
        icon: "🌍"
    }
];

const Services = () => {
    return (
        <section className="services-container" id='services'>
            <div className="services-header">
                <h2>Our Specialist Services</h2>
                <p>Tailored strategies designed to get you past the recruiter's filter and into the interview room.</p>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="icon-box">
                            <span>{service.icon}</span>
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>

                        <a href="https://wa.me/2347057578504?text=I%20want%20to%20book%20a%20consultation%20for%20..."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="learn-more">Book Consultation</a>

                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;