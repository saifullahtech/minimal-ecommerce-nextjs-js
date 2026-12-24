"use client";

// Mobile menu: a proper slide-in drawer from the left, instead of
// the old plain dropdown list. It groups links the way shoppers
// think (Shop / Help / Company), dims the page behind it, and
// closes on overlay tap, Esc, the X button, or any link click.
//
// Header owns the open/closed state and passes it down, so the
// logo and header icons can close the drawer too (see Header.jsx).
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/data/categories";
import Logo from "@/components/layout/Logo";
import Icon from "@/components/ui/Icon";

// Link groups as data: edit the menu here, not in the markup below.
const GROUPS = [
  {
    heading: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Gift Guide", href: "/gift-guide" },
      // Every category, straight from the shared data file.
      ...categories.map((category) => ({
        label: category.name,
        href: `/collections/${category.slug}`,
      })),
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

// Quick shortcuts pinned under the logo.
const SHORTCUTS = [
  { label: "Account", href: "/account", icon: "user" },
  { label: "Wishlist", href: "/wishlist", icon: "heart" },
  { label: "Orders", href: "/account/orders", icon: "bag" },
];

export default function MobileDrawer({ open, onClose }) {
  const pathname = usePathname();
  const closeRef = useRef(null);

  // While open: lock body scroll, close on Esc, and move focus to
  // the close button so keyboard users land inside the drawer.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Dim overlay: tapping it closes the drawer. */}
      <div
        className={`drawer-overlay${open ? " is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={`mobile-drawer${open ? " is-open" : ""}`}
        aria-label="Menu"
        aria-hidden={!open}
      >
        {/* Drawer head: logo goes home (and closes), X closes. */}
        <div className="mobile-drawer-head">
          <Link href="/" className="mobile-drawer-logo" onClick={onClose} aria-label="BWS Buy Wholesale home">
            <Logo size="compact" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="mobile-drawer-shortcuts">
          {SHORTCUTS.map((item) => (
            <Link key={item.label} href={item.href} onClick={onClose}>
              <Icon name={item.icon} size={18} />
              {item.label}
            </Link>
          ))}
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile">
          {GROUPS.map((group) => (
            <div key={group.heading} className="mobile-drawer-group">
              <h3>{group.heading}</h3>
              {group.links.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={`${group.heading}-${item.label}`}
                    href={item.href}
                    onClick={onClose}
                    className={active ? "is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    <Icon name="chevron-right" size={18} className="mobile-drawer-chevron" />
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <p className="mobile-drawer-foot">Free shipping over $75 · 60-day returns</p>
      </aside>
    </>
  );
}
