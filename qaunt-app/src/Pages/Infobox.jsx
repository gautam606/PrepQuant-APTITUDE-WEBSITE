import './Infobox.css'

export const Infobox = () => {
  return (
    <div className="infobox-section">
      <div className="infobox-header">
        <span className="section-badge">Get In Touch</span>
        <h2>Have Questions? Say Hi!</h2>
        <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-form-wrapper">
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" placeholder="How can we help?" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Write your message here..."></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message →</button>
        </form>
      </div>
    </div>
  );
};
