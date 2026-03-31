import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container" id="about">
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          A trusted digital banking platform designed to make your financial
          life simple, secure, and accessible anytime, anywhere.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Who We Are</h2>
          <p>
            Our Online Banking System is a modern financial platform that
            provides secure and convenient banking services to individuals and
            businesses. We combine advanced technology with customer-first
            values to deliver reliable banking solutions.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To empower customers with fast, transparent, and secure digital
            banking services that simplify financial management and support
            financial growth.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            To become a leading digital banking platform by offering innovative,
            safe, and user-friendly financial solutions trusted by millions.
          </p>
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose Us</h2>
        <ul>
          <li>✔ Secure transactions with advanced encryption</li>
          <li>✔ 24/7 access to your account</li>
          <li>✔ Fast fund transfers and bill payments</li>
          <li>✔ Transparent banking with real-time updates</li>
          <li>✔ Dedicated customer support</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutUs;
