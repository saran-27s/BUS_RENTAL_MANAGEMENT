import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About BusRental</h1>
        <p>Your trusted partner for reliable and comfortable bus transportation</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At BusRental, we are committed to providing safe, reliable, and comfortable 
            bus rental services for all your transportation needs. Whether you're planning 
            a corporate event, family trip, or group outing, we have the perfect bus for you.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>🚌 Modern Fleet</h3>
              <p>Our buses are regularly maintained and equipped with modern amenities for your comfort.</p>
            </div>
            <div className="benefit-item">
              <h3>👨‍✈️ Experienced Drivers</h3>
              <p>All our drivers are licensed, experienced, and trained in safe driving practices.</p>
            </div>
            <div className="benefit-item">
              <h3>💰 Transparent Pricing</h3>
              <p>No hidden fees. Our pricing is transparent and calculated per kilometer.</p>
            </div>
            <div className="benefit-item">
              <h3>📞 24/7 Support</h3>
              <p>Our customer support team is available round the clock to assist you.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Services</h2>
          <ul className="services-list">
            <li>Corporate transportation</li>
            <li>School and college trips</li>
            <li>Wedding transportation</li>
            <li>Tourist group travel</li>
            <li>Airport transfers</li>
            <li>Event transportation</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Contact Information</h2>
          <div className="contact-info">
            <p><strong>Phone:</strong> +91 9876543210</p>
            <p><strong>Email:</strong> info@busrental.com</p>
            <p><strong>Address:</strong> 123 Transport Hub, City Center, India</p>
            <p><strong>Working Hours:</strong> 24/7</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
