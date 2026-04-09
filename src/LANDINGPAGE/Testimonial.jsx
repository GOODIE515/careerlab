import React from "react";


const testimonials = [
  {
    text: `"I had applied to 50+ remote roles with zero responses. After the CV optimization, I got 3 interview calls in the first week!"`,
    name: "Chidi K.",
    role: "Software Engineer",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
  {
    text: `"The LinkedIn revamp changed everything. Recruiters now reach out to me instead of me hunting them. Highly recommended."`,
    name: "Tolu O.",
    role: "UX Designer",
    avatar: "https://i.pravatar.cc/40?img=5",
  },
  {
    text: `"The interview coaching gave me the confidence I needed for my interview with a UK-based startup. I landed the job!"`,
    name: "Bisi A.",
    role: "Data Analyst",
    avatar: "https://i.pravatar.cc/40?img=9",
  },
];

const Testimonial = () => {
  return (
    <div className="testimonial-container" id="results">
      {testimonials.map((item, index) => (
        <div className="testimonial-card" key={index}>
          
          <div className="stars">★★★★★</div>

          <p className="testimonial-text">{item.text}</p>

          <div className="testimonial-user">
            <img src={item.avatar} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <span>{item.role}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default Testimonial;