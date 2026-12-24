"use client";

// Demo newsletter form: validates locally and shows a thank-you state.
// Connect `onSubmit` to your email provider when a backend exists.
import { useState } from "react";

export default function Newsletter() {
  const [done, setDone] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <h2>Quiet news, once a month</h2>
        <p>New arrivals and small stories about how things are made. No noise.</p>
        {done ? (
          <p className="form-success" role="status">Thank you — you are on the list.</p>
        ) : (
          <form onSubmit={onSubmit} className="newsletter-form">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" required placeholder="you@example.com" />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
