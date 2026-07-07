import './About.css';

export const About = () => {
  const features = [
    { icon: "🎯", title: "Practice Questions", desc: "500+ placement-focused questions from easy to advanced levels." },
    { icon: "⏱️", title: "Timed Mock Tests", desc: "Simulate real exam conditions with countdown timers." },
    { icon: "📊", title: "Instant Feedback", desc: "Know your answer immediately with detailed explanations." },
    { icon: "🏆", title: "Performance Tracking", desc: "Track your score and identify weak areas to improve." },
  ];

  return (
    <div className="about-section">
      <div className="about-header">
        <span className="section-badge">About PrepQuant</span>
        <h2>Your Aptitude Preparation Partner</h2>
        <p>We help students crack placement aptitude tests with structured practice, topic-wise questions, and real-time feedback.</p>
      </div>

      <div className="features-grid">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="about-mission">
        <div className="mission-left">
          <h3>Our Mission</h3>
          <p>To simplify aptitude preparation for students aiming for campus placements. We provide a structured, user-friendly platform where learners can practice consistently, improve their skills, and build confidence to succeed in competitive exams.</p>
          <div className="mission-stats">
            <div><strong>10,000+</strong><span>Students</span></div>
            <div><strong>500+</strong><span>Questions</span></div>
            <div><strong>4</strong><span>Subjects</span></div>
          </div>
        </div>
        <div className="mission-right">
          <img src="https://images.pexels.com/photos/261909/pexels-photo-261909.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Study" />
        </div>
      </div>
    </div>
  );
};
