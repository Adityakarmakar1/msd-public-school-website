"use client";
import { useState, type FormEvent } from "react";
import { school } from "@/lib/content";

export default function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) { setError("Please fill in your name, email and message."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Please enter a valid email address."); return; }
    setError("");
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${school.email}?subject=${encodeURIComponent(subject || "Website enquiry")}&body=${body}`;
  }

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Your email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" name="subject" />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Your message</label>
        <textarea id="cf-message" name="message" rows={6} required />
      </div>
      {error && <p role="alert" style={{ color: "#a11", margin: 0 }}>{error}</p>}
      <div>
        <button type="submit" className="btn">Send</button>
        <p className="form-note">
          This opens your own email app with the message addressed to the school —
          nothing is sent by this website, and no details are stored here. For anything
          urgent, please call <a href={school.phoneHref}>{school.phoneDisplay}</a>.
        </p>
      </div>
    </form>
  );
}
