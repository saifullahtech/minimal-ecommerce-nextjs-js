"use client";

// Small "back to top" pill for the footer bottom bar.
// Smooth-scrolls to the top of the page (CSS also sets
// scroll-behavior: smooth, this is just the trigger).
import Icon from "@/components/ui/Icon";

export default function BackToTop() {
  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Icon name="arrow-up" size={15} />
      Back to top
    </button>
  );
}
