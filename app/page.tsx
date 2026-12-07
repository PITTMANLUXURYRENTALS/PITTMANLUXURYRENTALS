"use client";

import RentalForm from "./rental-form";

const phone = "8457059052";
const email = "Pittmanluxuryrentals@gmail.com";

export default function Home() {
  const subject = encodeURIComponent("Pittman Luxury Rentals - Reservation Request");
  const body = encodeURIComponent(
    "Hello Pittman Luxury Rentals,\n\nI would like to inquire about renting the 2008 Lexus ES 350.\n\nRequested rental dates:\nPickup time:\nReturn time:\nCustomer name:\nPhone number:\n\nThank you!"
  );

  return (
    <main>
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #f5f6fa; color: #17243b; }
        a { text-decoration: none; }
        .container { width: min(1100px, 90%); margin: auto; }
        .nav { background: #101b32; color: white; padding: 22px 0; }
        .nav-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; }
        .logo { font-size: 19px; font-weight: 800; letter-spacing: 1px; }
        .nav a { color: white; margin-left: 18px; font-size: 14px; }
        .hero { background: linear-gradient(135deg,#101b32,#243c61); color: white; padding: 100px 0; text-align: center; }
        .eyebrow { color: #d6b76a; letter-spacing: 3px; font-weight: 700; }
        h1 { font-size: clamp(38px,7vw,65px); margin: 20px 0; }
        .hero p { font-size: 18px; line-height: 1.8; }
        .btn { display: inline-block; background: #d6b76a; color: #101b32; padding: 15px 25px; border-radius: 6px; font-weight: 800; margin: 12px 8px 0 0; border: 0; cursor: pointer; }
        .section { padding: 65px 0; }
        .center { text-align: center; }
        .car { max-width: 650px; margin: 30px auto; background: white; border-radius: 14px; overflow: hidden; box-shadow: 0 8px 30px #101b3215; }
        .car-banner { background: #101b32; color: white; padding: 55px 20px; text-align: center; }
        .car-banner .car-icon { font-size: 65px; }
        .car-info { padding: 25px; }
        .car-info h3 { font-size: 25px; }
        .muted { color: #657187; line-height: 1.8; }
        .features { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; margin-top: 30px; }
        .feature { background: white; padding: 25px; border-radius: 10px; text-align: center; }
        .reservation-section { background: #fff; }
        .reservation-card { max-width: 700px; margin: 30px auto 0; padding: 30px; text-align: left; background: #f8f9fc; border: 1px solid #e4e8ef; border-radius: 14px; box-shadow: 0 8px 30px #101b3210; }
        .reservation-card form { display: grid; gap: 10px; }
        .reservation-card label { font-weight: 700; margin-top: 8px; }
        .reservation-card input, .reservation-card textarea { width: 100%; padding: 13px; border: 1px solid #cbd3df; border-radius: 6px; font: inherit; background: white; color: #17243b; }
        .reservation-card textarea { resize: vertical; }
        .reservation-card .btn { width: 100%; margin: 12px 0; }
        .reservation-card p { line-height: 1.6; }
        .contact { background: #101b32; color: white; padding: 55px 20px; text-align: center; }
        footer { background: #0a1222; color: #cbd3e0; text-align: center; padding: 30px 15px; line-height: 1.8; }
        @media(max-width:650px) {
          .nav-inner { justify-content: center; text-align: center; }
          .nav a { margin: 0 8px; }
          .features { grid-template-columns: 1fr; }
          .hero { padding: 75px 0; }
          .reservation-card { padding: 20px; }
        }
      `}</style>

      <header className="nav">
        <div className="container nav-inner">
          <div className="logo">PITTMAN LUXURY RENTALS</div>
          <nav>
            <a href="#fleet">Our Vehicle</a>
            <a href="#about">About</a>
            <a href="#reserve">Reserve</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <p className="eyebrow">LUXURY • COMFORT • CONVENIENCE</p>
          <h1>Drive in Comfort.<br />Travel in Style.</h1>
          <p>Your next journey starts here. Experience convenient vehicle rentals throughout Poughkeepsie and Dutchess County.</p>
          <a className="btn" href="#fleet">EXPLORE OUR VEHICLE</a>
          <a className="btn" href="#reserve">RESERVE NOW</a>
        </div>
      </section>

      <section className="section container center" id="fleet">
        <p className="eyebrow">OUR FLEET</p>
        <h2>Find Your Next Ride</h2>
        <p className="muted">Starting with comfort, style, and a smooth ride.</p>
        <div className="car">
          <div className="car-banner">
            <div className="car-icon">🚘</div>
            <p className="eyebrow">NOW ACCEPTING RESERVATION REQUESTS</p>
            <h2>2008 Lexus ES 350</h2>
            <p>Navy Blue</p>
          </div>
          <div className="car-info">
            <h3>2008 Lexus ES 350</h3>
            <p className="muted">Enjoy a comfortable luxury sedan for everyday travel, personal trips, and special occasions.</p>
            <p><strong>Rental Rate:</strong> $60 per day</p>
            <a className="btn" href="#reserve">REQUEST AVAILABILITY</a>
          </div>
        </div>
      </section>

      <section className="section reservation-section" id="reserve">
        <div className="container center">
          <p className="eyebrow">START YOUR RESERVATION</p>
          <h2>Request the Lexus ES 350</h2>
          <p className="muted">Send your rental dates and contact information. Your request is not confirmed until approved by the owner.</p>
          <div className="reservation-card">
            <RentalForm />
          </div>
        </div>
      </section>

      <section className="section container center" id="about">
        <p className="eyebrow">WHY CHOOSE US</p>
        <h2>Your Journey Matters</h2>
        <p className="muted">At Pittman Luxury Rentals, our goal is to make renting a vehicle simple, convenient, and professional. We are proud to serve Poughkeepsie and Dutchess County.</p>
        <div className="features">
          <div className="feature"><h3>🚘 Comfort</h3><p className="muted">Enjoy a comfortable ride.</p></div>
          <div className="feature"><h3>🤝 Service</h3><p className="muted">Friendly, professional customer service.</p></div>
          <div className="feature"><h3>📍 Local</h3><p className="muted">Serving Dutchess County, NY.</p></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <p className="eyebrow">LET'S GET YOU ON THE ROAD</p>
          <h2>Ready to Reserve?</h2>
          <p>Contact us today to ask about availability, rental rates, and reservation requirements.</p>
          <a className="btn" href={`tel:${phone}`}>CALL (845) 705-9052</a>
          <a className="btn" href={`mailto:${email}?subject=${subject}&body=${body}`}>EMAIL US</a>
          <p style={{ marginTop: 25 }}>Monday – Sunday | 9 AM – 5 PM</p>
        </div>
      </section>

      <footer>
        <strong>PITTMAN LUXURY RENTALS</strong>
        <p>Poughkeepsie, NY 12601</p>
        <p>(845) 705-9052</p>
        <p>{email}</p>
        <p>Serving Dutchess County, New York</p>
        <p>Monday – Sunday | 9 AM – 5 PM</p>
        <p>© {new Date().getFullYear()} Pittman Luxury Rentals</p>
      </footer>
    </main>
  );
}
