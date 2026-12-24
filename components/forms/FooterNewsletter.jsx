"use client";

// Compact newsletter signup for the footer.
// Demo only: validates locally and shows a thank-you message.
// When the backend arrives, POST the email from onSubmit instead.
import { useState } from "react";
import Icon from "@/components/ui/Icon";

export default function FooterNewsletter() {
  const [done, setDone] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setDone(true);
  }

  if (done) {
    return <p className="footer-news-done">Shukriya! You are on the list. ✓</p>;
  }

  return (
    <form className="footer-news-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="footer-news-email">
        Email address for newsletter
      </label>
      <input
        id="footer-news-email"
        type="email"
        required
        placeholder="Your email for offers"
        autoComplete="email"
      />
      <button type="submit" aria-label="Subscribe to newsletter">
        <Icon name="arrow-right" size={18} />
      </button>
    </form>
  );
}
