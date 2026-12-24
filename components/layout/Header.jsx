"use client";

// Header is a client component because it reads cart/wishlist counts
// and owns the mobile drawer + search toggle state.
import { useCallback, useState } from "react";
import Link from "next/link";
import { primaryNav } from "@/lib/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import Logo from "@/components/layout/Logo";
import MobileDrawer from "@/components/layout/MobileDrawer";
import Icon from "@/components/ui/Icon";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, setDrawerOpen } = useCart();
  const { count: wishCount } = useWishlist();

  // One place that closes every header panel. The logo, nav links
  // and header icons all call this, so navigating never leaves the
  // drawer/search hanging open over the new page (the old bug:
  // tapping the logo went home but the menu stayed on top).
  const closePanels = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={() => {
            setSearchOpen(false);
            setMenuOpen((open) => !open);
          }}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        {/* Brand logo: always goes home AND closes any open panel. */}
        <Link
          href="/"
          className="logo-link"
          onClick={closePanels}
          aria-label="BWS Buy Wholesale home"
        >
          <Logo size="compact" />
        </Link>

        {/* Menu labels/order come from lib/data/navigation.js */}
        <nav className="main-nav" aria-label="Main">
          {primaryNav.map((item) => (
            <Link key={item.label} href={item.href} onClick={closePanels}>{item.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
            aria-expanded={searchOpen}
            aria-label="Search"
          >
            <Icon name="search" />
          </button>
          <Link href="/account" className="icon-btn" onClick={closePanels} aria-label="Account"><Icon name="user" /></Link>
          <Link href="/wishlist" className="icon-btn" onClick={closePanels} aria-label={`Wishlist, ${wishCount} items`}>
            <Icon name="heart" filled={wishCount > 0} />{wishCount ? <span className="count-badge">{wishCount}</span> : null}
          </Link>
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              closePanels();
              setDrawerOpen(true);
            }}
            aria-label={`Open cart, ${count} items`}
          >
            <Icon name="bag" />{count ? <span className="count-badge">{count}</span> : null}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div className="search-bar">
          <form action="/search" className="container search-form" role="search" onSubmit={closePanels}>
            <label className="sr-only" htmlFor="site-search">Search products</label>
            <input id="site-search" name="q" type="search" placeholder="Search notebooks, sweaters, snacks…" autoFocus />
            <button type="submit" className="btn btn-primary btn-small">Search</button>
          </form>
        </div>
      ) : null}

      {/* Slide-in side drawer (overlay, groups, Esc/scroll-lock). */}
      <MobileDrawer open={menuOpen} onClose={closePanels} />
    </header>
  );
}
