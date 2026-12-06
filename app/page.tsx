
export default function Home() {
  return (
    <>
      <header>
        <nav className="container">
          <div className="logo">PITTMAN LUXURY RENTALS</div>
          <div>
            <a href="#fleet">Our Vehicle</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <p>YOUR JOURNEY. YOUR COMFORT. OUR PRIORITY.</p>
            <h1>Drive in Comfort.<br />Travel in Style.</h1>
            <p>
              Convenient vehicle rentals serving Poughkeepsie
              and Dutchess County, New York.
            </p>
            <a className="btn" href="#fleet">Explore Our Vehicle</a>
          </div>
        </section>

        <section className="section container" id="fleet">
          <h2>Our Launch Fleet</h2>
          <p>Start your journey with PITTMAN LUXURY RENTALS.</p>

          <div className="car-card">
            <div
              style={{
                background: "#101b32",
                color: "white",
                borderRadius: "12px",
                padding: "55px 15px",
                textAlign: "center"
              }}
            >
              <div style={{ fontSize: "48px" }}>🚘</div>
              <p style={{ marginTop: "12px" }}>NOW INTRODUCING</p>
              <h2 style={{ color: "white", marginTop: "8px" }}>
                2008 Lexus ES 350
              </h2>
              <p style={{ color: "#d8e0ee" }}>Navy Blue</p>
            </div>

            <h2 style={{ marginTop: "22px" }}>2008 Lexus ES 350</h2>
            <p className="details">
              Comfortable luxury sedan for your everyday
              travel and special occasions.
            </p>
            <p className="price">Contact us for rental rates</p>
            <a className="btn" href="#contact">Request Availability</a>
          </div>
        </section>

        <section className="section container" id="about">
          <h2>Why Choose Pittman?</h2>
          <p className="details">
            We are committed to providing a convenient,
            professional rental experience with customer
            service you can count on.
          </p>
        </section>

        <section className="section container" id="contact">
          <div className="form-card">
            <h2>Ready to Reserve?</h2>
            <p className="details">
              Contact us to ask about vehicle availability,
              rental rates, and reservation requirements.
              All requests are subject to confirmation.
            </p>

            <a className="btn" href="tel:8457059052">
              Call (845) 705-9052
            </a>

            <br />

            <a
              className="btn"
              href="mailto:Pittmanluxuryrentals@gmail.com?subject=Rental%20Inquiry"
            >
              Email Us
            </a>
          </div>
        </section>
      </main>

      <footer>
        <strong>PITTMAN LUXURY RENTALS</strong>
        <p>Poughkeepsie, NY 12601</p>
        <p>(845) 705-9052</p>
        <p>Pittmanluxuryrentals@gmail.com</p>
        <p>Monday–Sunday | 9 AM–5 PM</p>
        <p>Serving Dutchess County, New York</p>
        <p>© {new Date().getFullYear()} Pittman Luxury Rentals</p>
      </footer>
    </>
  );
}
