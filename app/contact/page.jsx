"use client";

// Contact form with local success state; wire onSubmit to an API
// route or form service when the backend exists.
import { useState } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="container page-narrow">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <h1>Contact us</h1>
      <p className="page-intro">Questions about an order or a product? Send a message and we will reply within two business days.</p>
      {sent ? (
        <p className="form-success" role="status">Thank you — your message has been noted (demo form, nothing was sent).</p>
      ) : (
        <form onSubmit={onSubmit}>
          <label>Name<input autoComplete="name" required /></label>
          <label>Email<input type="email" autoComplete="email" required /></label>
          <label>Topic
            <select defaultValue="order">
              <option value="order">Order help</option>
              <option value="product">Product question</option>
              <option value="returns">Returns</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label>Message<textarea rows={5} required /></label>
          <button type="submit" className="btn btn-primary">Send message</button>
        </form>
      )}
    </main>
  );
}
