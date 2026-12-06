
"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase/client";

export default function RentalForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    const pickupDate = String(data.get("pickup_date"));
    const returnDate = String(data.get("return_date"));

    if (returnDate <= pickupDate) {
      setMessage("Return date must be after pickup date.");
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("rental_inquiries")
      .insert({
        customer_name: String(data.get("customer_name")),
        email: String(data.get("email")),
        phone: String(data.get("phone")),
        pickup_date: pickupDate,
        return_date: returnDate,
        message: String(data.get("message") || ""),
        status: "pending"
      });

    if (error) {
      setMessage("We couldn't submit your request. Please contact us by phone.");
    } else {
      setMessage("Your rental request was submitted! We will contact you to confirm availability.");
      form.reset();
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Full Name</label>
      <input name="customer_name" required placeholder="Your full name" />

      <label>Email Address</label>
      <input name="email" type="email" required placeholder="Your email" />

      <label>Phone Number</label>
      <input name="phone" type="tel" required placeholder="Your phone number" />

      <label>Pickup Date</label>
      <input name="pickup_date" type="date" required />

      <label>Return Date</label>
      <input name="return_date" type="date" required />

      <label>Additional Information</label>
      <textarea name="message" rows={4} placeholder="Questions or special requests" />

      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Rental Request"}
      </button>

      {message && <p role="status">{message}</p>}
    </form>
  );
}
