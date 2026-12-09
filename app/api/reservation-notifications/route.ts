import { NextResponse } from "next/server";

export const runtime = "nodejs";

const OWNER_EMAILS = [
  "Pittmanluxuryrentals@gmail.com",
  "ArielMfeliz92@gmail.com",
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return NextResponse.json(
      { error: "Email notifications are not configured yet." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const pickupDate = String(body.pickup_date ?? "").trim();
  const returnDate = String(body.return_date ?? "").trim();
  const rentalDays = Number(body.rental_days);
  const estimatedRental = Number(body.estimated_rental);
  const notes = String(body.notes ?? "").trim();

  if (
    !name ||
    !email ||
    !phone ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !pickupDate ||
    !returnDate ||
    !Number.isInteger(rentalDays) ||
    rentalDays < 1 ||
    !Number.isFinite(estimatedRental)
  ) {
    return NextResponse.json({ error: "Missing or invalid reservation details." }, { status: 400 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safePickup = escapeHtml(pickupDate);
  const safeReturn = escapeHtml(returnDate);
  const safeNotes = escapeHtml(notes || "None");

  const customerHtml = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171717">
      <h2>PITTMAN LUXURY RENTALS</h2>
      <p>Hello ${safeName},</p>
      <p>We received your rental request. Your request is <strong>pending owner approval</strong>; this email is not a confirmed reservation.</p>
      <h3>Request details</h3>
      <p><strong>Vehicle:</strong> Navy blue 2008 Lexus ES 350</p>
      <p><strong>Pickup:</strong> ${safePickup}</p>
      <p><strong>Return:</strong> ${safeReturn}</p>
      <p><strong>Rental length:</strong> ${rentalDays} day(s)</p>
      <p><strong>Estimated rental charge:</strong> $${estimatedRental.toFixed(2)}</p>
      <p>The refundable $100 security deposit is separate. Our team will contact you after reviewing availability.</p>
      <p>Questions? Call (845) 705-9052 or email Pittmanluxuryrentals@gmail.com.</p>
    </div>`;

  const ownerHtml = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171717">
      <h2>New rental request received</h2>
      <p><strong>Customer:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Vehicle:</strong> Navy blue 2008 Lexus ES 350</p>
      <p><strong>Pickup:</strong> ${safePickup}</p>
      <p><strong>Return:</strong> ${safeReturn}</p>
      <p><strong>Rental length:</strong> ${rentalDays} day(s)</p>
      <p><strong>Estimated rental charge:</strong> $${estimatedRental.toFixed(2)}</p>
      <p><strong>Additional information:</strong> ${safeNotes}</p>
      <p>Log in to the owner dashboard to review and approve or decline this request.</p>
    </div>`;

  const sendEmail = async (to: string[], subject: string, html: string) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, html }),
      cache: "no-store",
    });
    if (!response.ok) {
      const details = await response.text();
      console.error("Reservation email provider error:", response.status, details);
      throw new Error("Email delivery failed.");
    }
  };

  try {
    await Promise.all([
      sendEmail([email], "We received your rental request", customerHtml),
      sendEmail(OWNER_EMAILS, "New PITTMAN LUXURY RENTALS request", ownerHtml),
    ]);
    return NextResponse.json({ sent: true });
  } catch {
    return NextResponse.json(
      { error: "The reservation was saved, but email notifications could not be sent." },
      { status: 502 },
    );
  }
}
