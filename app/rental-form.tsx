"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase/client";

const DAILY_RATE = 60;
const INCLUDED_MILES_PER_DAY = 150;
const SECURITY_DEPOSIT = 100;

export default function RentalForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [estimate, setEstimate] = useState<number | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const pickupDate = String(data.get("pickup_date") || "");
    const returnDate = String(data.get("return_date") || "");
    const pickup = new Date(`${pickupDate}T00:00:00Z`);
    const returning = new Date(`${returnDate}T00:00:00Z`);
    const rentalDays = Math.round((returning.getTime() - pickup.getTime()) / 86400000);

    if (!pickupDate || !returnDate || !Number.isFinite(rentalDays) || rentalDays < 1) {
      setMessage("Please choose a return date that is at least one day after pickup.");
      setLoading(false);
      return;
    }

    const estimatedRental = rentalDays * DAILY_RATE;
    setEstimate(estimatedRental);

    const reservation = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      pickup_date: pickupDate,
      return_date: returnDate,
      rental_days: rentalDays,
      estimated_rental: estimatedRental,
      notes: String(data.get("notes") || "").trim() || null,
      status: "Pending",
    };

    const { error } = await supabase.from("reservations").insert(reservation);

    if (error) {
      console.error("Reservation submission failed:", error.message);
      setMessage("We couldn't submit your request right now. Please call (845) 705-9052 for assistance.");
    } else {
      form.reset();
      setMessage("Your reservation request was received and is pending owner approval. No rental is confirmed yet.");

      try {
        const emailResponse = await fetch("/api/reservation-notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reservation),
        });
        if (!emailResponse.ok) {
          const emailResult = await emailResponse.json().catch(() => ({}));
          console.error("Reservation saved, but email notifications were not sent:", emailResult.error || emailResponse.statusText);
          setMessage("Your reservation request was saved successfully and is pending owner approval. Email notifications are not active yet; our team will contact you.");
        } else {
          setMessage("Your reservation request was received! A confirmation email has been sent, and your request is pending owner approval. No rental is confirmed yet.");
        }
      } catch (emailError) {
        console.error("Reservation saved, but email notifications could not be reached:", emailError);
        setMessage("Your reservation request was saved successfully and is pending owner approval. Email notifications are not active yet; our team will contact you.");
      }
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="rental-name">Full Name</label>
      <input id="rental-name" name="name" autoComplete="name" required placeholder="Your full name" />

      <label htmlFor="rental-email">Email Address</label>
      <input id="rental-email" name="email" type="email" autoComplete="email" required placeholder="Your email" />

      <label htmlFor="rental-phone">Phone Number</label>
      <input id="rental-phone" name="phone" type="tel" autoComplete="tel" required placeholder="Your phone number" />

      <label htmlFor="rental-pickup">Pickup Date</label>
      <input id="rental-pickup" name="pickup_date" type="date" required />

      <label htmlFor="rental-return">Return Date</label>
      <input id="rental-return" name="return_date" type="date" required />

      <label htmlFor="rental-notes">Additional Information</label>
      <textarea id="rental-notes" name="notes" rows={4} placeholder="Questions or special requests" />

      <div aria-live="polite">
        <p><strong>Rental rate:</strong> $60 per day</p>
        <p><strong>Refundable security deposit:</strong> $100</p>
        <p><strong>Mileage:</strong> {INCLUDED_MILES_PER_DAY} miles per rental day included; $0.25 per additional mile.</p>
        {estimate !== null && <p><strong>Estimated rental charge:</strong> ${estimate.toFixed(2)} (security deposit not included)</p>}
      </div>

      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Rental Request"}
      </button>

      {message && <p role="status">{message}</p>}
      <p>Minimum renter age: 21. All requests are subject to owner approval and availability.</p>
    </form>
  );
}
