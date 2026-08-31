import React from 'react';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* მარცხენა მხარე: ინფო და ფორმა */}
        <div className="contact-info-form">
          <h2>Contact Us</h2>
          
          <div className="contact-details">
            <div className="contact-item">
              <span className="icon">📍</span>
              <div>
                <strong>Location</strong>
                <p>Main Street, City</p>
              </div>
            </div>
            
            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="icon">✉️</span>
              <div>
                <strong>Email</strong>
                <p>support@dreamspot.com</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <input type="text" placeholder="Enter Your Name" required />
              <input type="email" placeholder="Enter Your Email" required />
            </div>
            <textarea placeholder="Enter Your Message" rows="4" required></textarea>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>

        
        <div className="contact-image-wrapper">
          <img src="/images/7.png" alt="Contact Food" className="contact-img" />
        </div>
      </div>
    </section>
  );
}

export default Contact;