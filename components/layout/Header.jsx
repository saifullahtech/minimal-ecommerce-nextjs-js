"use client";

// Header is a client component because it reads cart/wishlist counts
// and owns the mobile drawer + search toggle state.
import { useState } from "react";
import Link from "next/link";
import { primaryNav, utilityNav } from "@/lib/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, setDrawerOpen } = useCart();
  const { count: wishCount } = useWishlist();

  return (
    <header className="header">
      <div className="container header-inner">
        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* LOGO SWAP: replace this text with your own logo, e.g.
            <img src="/logo.svg" alt="Your Store" height={28} />
            (put the file in /public). Same in Footer.jsx. */}
        <Link href="/" className="logo" aria-label="MINIMAL. home">
          MINIMAL<span className="logo-dot">.</span>
        </Link>

        {/* Menu labels/order come from lib/data/navigation.js */}
        <nav className="main-nav" aria-label="Main">
          {primaryNav.map((item) => (
            <Link key={item.label} href={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={() => setSearchOpen((open) => !open)} aria-expanded={searchOpen} aria-label="Search">
            ⌕
          </button>
          <Link href="/account" className="icon-btn" aria-label="Account">○</Link>
          <Link href="/wishlist" className="icon-btn" aria-label={`Wishlist, ${wishCount} items`}>
            ♡{wishCount ? <span className="count-badge">{wishCount}</span> : null}
          </Link>
          <button type="button" className="icon-btn" onClick={() => setDrawerOpen(true)} aria-label={`Open cart, ${count} items`}>
            ▢{count ? <span className="count-badge">{count}</span> : null}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div className="search-bar">
          <form action="/search" className="container search-form" role="search">
            <label className="sr-only" htmlFor="site-search">Search products</label>
            <input id="site-search" name="q" type="search" placeholder="Search notebooks, sweaters, snacks…" autoFocus />
            <button type="submit" className="btn btn-primary btn-small">Search</button>
          </form>
        </div>
      ) : null}

      {menuOpen ? (
        <nav className="mobile-nav" aria-label="Mobile">
          {[...primaryNav, ...utilityNav].map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
