"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase/client";

const OWNER_EMAILS = ["Pittmanluxuryrentals@gmail.com", "ArielMfeliz92@yahoo.com"].map((email) => email.toLowerCase());
type Reservation = { id: string; created_at: string; name: string; email: string; phone: string; pickup_date: string; return_date: string; rental_days: number; estimated_rental: number; notes: string | null; status: "Pending" | "Approved" | "Declined" };

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("Pending");

  const loadReservations = useCallback(async () => {
    const { data, error } = await supabase.from("reservations").select("*").order("created_at", { ascending: false });
    if (error) { setMessage("Could not load reservations. The owner database permissions may still need to be enabled in Supabase."); return; }
    setReservations((data || []) as Reservation[]);
    setMessage("");
  }, []);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const current = data.session;
      if (current && !OWNER_EMAILS.includes((current.user.email || "").toLowerCase())) {
        void supabase.auth.signOut();
        setMessage("This email address is not authorized for the owner dashboard.");
        setSession(null);
      } else setSession(current);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession && !OWNER_EMAILS.includes((nextSession.user.email || "").toLowerCase())) {
        void supabase.auth.signOut(); setSession(null);
        setMessage("This email address is not authorized for the owner dashboard.");
      } else setSession(nextSession);
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => { if (session) void loadReservations(); }, [session, loadReservations]);

  async function sendLoginLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!OWNER_EMAILS.includes(normalizedEmail)) { setMessage("That email is not on the approved owner list."); return; }
    setSending(true); setMessage("");
    const { error } = await supabase.auth.signInWithOtp({ email: normalizedEmail, options: { emailRedirectTo: window.location.origin + "/admin" } });
    setMessage(error ? error.message : "A secure sign-in link has been sent. Open it to access the dashboard.");
    setSending(false);
  }

  async function changeStatus(id: string, status: Reservation["status"]) {
    setMessage("");
    const { error } = await supabase.from("reservations").update({ status }).eq("id", id);
    if (error) { setMessage("Could not update this request. The owner update permissions may still need to be enabled in Supabase."); return; }
    await loadReservations();
  }

  async function signOut() { await supabase.auth.signOut(); setReservations([]); setMessage("You have been signed out."); }
  const visibleReservations = filter === "All" ? reservations : reservations.filter((item) => item.status === filter);

  return (
    <main style={{ minHeight: "100vh", background: "#f3f5f9", color: "#17243b", padding: "32px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 1050, margin: "0 auto" }}>
        <header style={{ background: "#101b32", color: "white", padding: 24, borderRadius: 12, marginBottom: 24 }}>
          <p style={{ color: "#d6b76a", letterSpacing: 2, fontSize: 12, fontWeight: 700 }}>PRIVATE OWNER AREA</p>
          <h1 style={{ margin: "8px 0", fontSize: 28 }}>Pittman Luxury Rentals</h1>
          <p style={{ margin: 0, color: "#d7deea" }}>Reservation management dashboard</p>
        </header>
        {loading ? <p>Loading secure owner access…</p> : !session ? (
          <section style={{ background: "white", borderRadius: 12, padding: 24, maxWidth: 480, boxShadow: "0 8px 28px #101b3210" }}>
            <h2 style={{ marginTop: 0 }}>Owner sign in</h2>
            <p>Enter one of the two approved owner email addresses. We’ll email you a secure sign-in link.</p>
            <form onSubmit={sendLoginLink} style={{ display: "grid", gap: 12 }}>
              <label htmlFor="owner-email" style={{ fontWeight: 700 }}>Owner email</label>
              <input id="owner-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your owner email" style={{ padding: 13, border: "1px solid #cbd3df", borderRadius: 6, fontSize: 16 }} />
              <button disabled={sending} type="submit" style={{ padding: 14, background: "#d6b76a", color: "#101b32", border: 0, borderRadius: 6, fontWeight: 800, cursor: "pointer" }}>{sending ? "Sending…" : "Email me a sign-in link"}</button>
            </form>
          </section>
        ) : (
          <section>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div><strong>Signed in as {session.user.email}</strong><p style={{ margin: "5px 0", color: "#657187" }}>Only approved owners can view and manage customer requests.</p></div>
              <button onClick={signOut} style={{ padding: "10px 16px", border: "1px solid #cbd3df", borderRadius: 6, background: "white", cursor: "pointer" }}>Sign out</button>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
              {["Pending", "Approved", "Declined", "All"].map((value) => <button key={value} onClick={() => setFilter(value)} style={{ padding: "9px 14px", borderRadius: 20, border: "1px solid #cbd3df", background: filter === value ? "#101b32" : "white", color: filter === value ? "white" : "#17243b", cursor: "pointer" }}>{value}</button>)}
              <button onClick={() => void loadReservations()} style={{ padding: "9px 14px", borderRadius: 20, border: "1px solid #d6b76a", background: "#fff8e7", cursor: "pointer" }}>Refresh</button>
            </div>
            {visibleReservations.length === 0 ? <div style={{ background: "white", padding: 24, borderRadius: 10 }}>No {filter.toLowerCase()} reservation requests yet.</div> : (
              <div style={{ display: "grid", gap: 14 }}>
                {visibleReservations.map((item) => (
                  <article key={item.id} style={{ background: "white", padding: 20, borderRadius: 10, boxShadow: "0 4px 18px #101b320b" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
                      <div><h2 style={{ margin: "0 0 6px", fontSize: 20 }}>{item.name}</h2><div style={{ color: "#657187", lineHeight: 1.7 }}>{item.email} · {item.phone}</div></div>
                      <strong style={{ color: item.status === "Pending" ? "#986b0b" : "#17243b" }}>{item.status}</strong>
                    </div>
                    <p><strong>Dates:</strong> {item.pickup_date} to {item.return_date} ({item.rental_days} days)</p>
                    <p><strong>Estimated rental:</strong> {"$" + Number(item.estimated_rental).toFixed(2)} <span style={{ color: "#657187" }}>+ $100 refundable security deposit</span></p>
                    {item.notes && <p><strong>Customer notes:</strong> {item.notes}</p>}
                    <p style={{ color: "#657187", fontSize: 13 }}>Submitted {new Date(item.created_at).toLocaleString()}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {item.status !== "Approved" && <button onClick={() => void changeStatus(item.id, "Approved")} style={{ padding: "10px 14px", background: "#e6f4ea", border: "1px solid #b7dfc1", borderRadius: 6, cursor: "pointer" }}>Approve</button>}
                      {item.status !== "Declined" && <button onClick={() => void changeStatus(item.id, "Declined")} style={{ padding: "10px 14px", background: "#fff0f0", border: "1px solid #edc1c1", borderRadius: 6, cursor: "pointer" }}>Decline</button>}
                      {item.status !== "Pending" && <button onClick={() => void changeStatus(item.id, "Pending")} style={{ padding: "10px 14px", background: "#f0f2f6", border: "1px solid #cbd3df", borderRadius: 6, cursor: "pointer" }}>Mark pending</button>}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
        {message && <p role="status" style={{ marginTop: 18, padding: 14, background: "white", borderRadius: 8, lineHeight: 1.5 }}>{message}</p>}
        <p style={{ marginTop: 28, color: "#657187", fontSize: 13 }}>Customer reservation requests remain unconfirmed until an owner contacts the customer.</p>
      </div>
    </main>
  );
}
