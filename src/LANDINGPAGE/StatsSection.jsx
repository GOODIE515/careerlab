import React, { useEffect, useRef, useState } from "react";


const Counter = ({ end, suffix, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startValue = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      startValue += increment;

      if (startValue >= end) {
        startValue = end;
        clearInterval(timer);
      }

      setCount(Math.floor(startValue));
    }, 16);

    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <h2 className="stat-number">
      {count}
      {suffix}
    </h2>
  );
};

const StatsSection = () => {
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          setStartCount(true);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-container">

        <div className="stat-box">
          <Counter end={500} suffix="+" start={startCount} />
          <p>CVS OPTIMIZED</p>
        </div>

        <div className="stat-box">
          <Counter end={92} suffix="%" start={startCount} />
          <p>INTERVIEW CALLBACKS</p>
        </div>

        <div className="stat-box">
          <Counter end={120} suffix="+" start={startCount} />
          <p>REMOTE SUCCESS STORIES</p>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;