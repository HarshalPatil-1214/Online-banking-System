import "./ContactUs.css";
import { useState } from "react";

function ContactUs() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    // Print data
    console.log("Contact Form Data:", formData);

    // Show success alert
    alert("✅ Feedback sent successfully!");

    // Clear form
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-container" id="contact">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We’re here to help you. Reach out to us for any banking queries,
          support, or feedback.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>

          <p><strong>📍 Address:</strong><br />
            Online Banking System,<br />
            Tech Park, Mumbai, India
          </p>

          <p><strong>📞 Phone:</strong><br />
            +91 1800 123 4567
          </p>

          <p><strong>✉️ Email:</strong><br />
            support@onlinebanking.com
          </p>

          <p><strong>⏰ Working Hours:</strong><br />
            24/7 Customer Support
          </p>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                rows="4"
                name="message"
                placeholder="Write your message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit">Submit</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
