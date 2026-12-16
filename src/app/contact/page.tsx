"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json() as { error?: string; message?: string };
      if (!response.ok) throw new Error(result.error ?? "Your message could not be sent.");
      setMessage(result.message ?? "Your message has been sent.");
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your message could not be sent.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="page-shell standard-page contact-page">
      <div className="contact-intro">
        <span className="section-index">CONTACT / 001</span>
        <h1>Have a story<br /><em>to share?</em></h1>
        <p>Questions, corrections, or ideas for the archive? Send a note and we’ll get back to you.</p>
        <div className="contact-detail"><Mail size={17} /><span><strong>Contact details coming soon</strong><small>A direct email or social account will be listed once supplied by the project owner.</small></span></div>
      </div>
      <div className="contact-form-panel">
        <div className="form-panel-title"><MessageSquare size={18} /><h2>Send a message</h2></div>
        <p className="form-helper">Messages are delivered via the configured email service.</p>
        <form className="auth-form" onSubmit={submit}>
          <label className="form-field"><span>Your name</span><input name="name" autoComplete="name" required maxLength={100} /></label>
          <label className="form-field"><span>Email address</span><input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
          <label className="form-field"><span>Message</span><textarea name="message" rows={5} required minLength={10} maxLength={5000} /></label>
          {error && <p className="form-message form-error" role="alert">{error}</p>}
          {message && <p className="form-message form-success" role="status">{message}</p>}
          <button className="button button-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"} <ArrowUpRight size={15} /></button>
        </form>
      </div>
    </section>
  );
}
