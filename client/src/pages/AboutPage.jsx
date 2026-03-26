import Navbar from "../components/Navbar";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="about-title animate-fadeIn">Our Sweet Story</h1>
          <p className="about-lead animate-fadeIn">
            Crafting delicious memories since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-image animate-slideInLeft">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop"
                alt="Bakery interior"
              />
            </div>
            <div className="story-content animate-slideInRight">
              <h2 className="section-title">A Passion for Perfection</h2>
              <p className="story-text">
                Sweet Delights was born from a simple dream: to create cakes
                that not only taste amazing but also bring joy to every
                celebration. What started as a small home bakery has grown into
                a beloved destination for cake lovers across the city.
              </p>
              <p className="story-text">
                Our founder, Maria Santos, spent years perfecting her craft in
                renowned bakeries across Europe before bringing her expertise
                home. Today, every cake we create combines traditional
                techniques with innovative flavors.
              </p>
              <p className="story-text">
                We believe that every cake tells a story, and we're honored to
                be part of your most precious moments—from birthdays to
                weddings, and everything in between.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title text-center mb-xl">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3 className="value-title">Quality First</h3>
              <p className="value-text">
                We use only premium ingredients sourced from trusted suppliers.
                No shortcuts, no compromises.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">💚</div>
              <h3 className="value-title">Made with Love</h3>
              <p className="value-text">
                Every cake is handcrafted with care and attention to detail. We
                treat each order as if it were for our own family.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3 className="value-title">Creative Excellence</h3>
              <p className="value-text">
                From classic designs to custom creations, we push the boundaries
                of cake artistry.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3 className="value-title">Customer Delight</h3>
              <p className="value-text">
                Your satisfaction is our success. We go above and beyond to
                exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

   
  

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container text-center">
          <h2 className="cta-title">Ready to Order?</h2>
          <p className="cta-text">
            Browse our collection and find the perfect cake for your next
            celebration
          </p>
          <a href="/cakes" className="btn btn-primary btn-lg">
            View Our Cakes
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">Sweet Delights</h3>
              <p className="footer-text">
                Making your celebrations sweeter since 2020
              </p>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/cakes">Cakes</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-subtitle">Contact Us</h4>
              <p className="footer-text">
                📧 adityaK@gmail.com
                <br />
                📞 8090412588
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Sweet Delights. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
