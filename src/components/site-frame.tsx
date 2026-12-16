"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clapperboard,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";

const links = [
  { href: "/catalogue", label: "Discover" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV" },
  { href: "/upcoming", label: "Upcoming" },
  { href: "/timeline", label: "Timeline" },
  { href: "/watchlist", label: "My list" },
  { href: "/settings", label: "Settings" },
];

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, user, signOut } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountError, setAccountError] = useState("");

  async function handleSignOut() {
    setAccountError("");
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      setAccountError(error instanceof Error ? error.message : "Could not sign out.");
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Marvel Hub home">
            <span className="brand-mark"><Clapperboard size={17} strokeWidth={2.2} /></span>
            <span>MARVEL<span className="brand-muted">HUB</span></span>
          </Link>
          <button
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                className={pathname === link.href ? "nav-link active" : "nav-link"}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link className="nav-link nav-quiet" href="/founder" onClick={() => setMenuOpen(false)}>About</Link>
            <Link className="nav-link nav-quiet" href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button theme-button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            {user ? (
              <div className="account-actions">
                <Link className="avatar-link" href="/settings" aria-label="Account settings">
                  {(user.user_metadata?.display_name as string | undefined)?.slice(0, 1) ??
                    user.email?.slice(0, 1) ??
                    "M"}
                </Link>
                <button className="text-button sign-out-button" onClick={handleSignOut}>
                  Sign out
                </button>
              </div>
            ) : (
              <Link className="button button-small button-outline" href="/sign-in">Sign in</Link>
            )}
          </div>
        </div>
        {accountError && <p className="header-error" role="alert">{accountError}</p>}
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark"><Clapperboard size={16} /></span>
          <span>MARVEL<span className="brand-muted">HUB</span></span>
        </Link>
        <p>An independent guide to stories across the Marvel multiverse.</p>
        <div className="footer-links">
          <Link href="/founder">Our story</Link>
          <Link href="/contact">Contact</Link>
          <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
            Data partner <ArrowUpRight size={12} />
          </a>
        </div>
        <small>Marvel Hub is an unofficial fan project and is not affiliated with Marvel or its parent companies.</small>
      </footer>
      <IntroGate />
    </>
  );
}

function IntroGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    const url = new URL(window.location.href);
    const replay = url.searchParams.get("intro") === "1";
    const frame = replay || sessionStorage.getItem("marvel-hub:intro-seen") !== "1"
      ? requestAnimationFrame(show)
      : 0;
    window.addEventListener("marvel-hub:replay-intro", show);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("marvel-hub:replay-intro", show);
    };
  }, []);

  function enter() {
    sessionStorage.setItem("marvel-hub:intro-seen", "1");
    setVisible(false);
    if (window.location.search.includes("intro=1")) {
      window.history.replaceState({}, "", "/");
    }
  }

  if (!visible) return null;

  return (
    <div className="intro-screen" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div className="intro-orbit intro-orbit-one" />
      <div className="intro-orbit intro-orbit-two" />
      <div className="intro-content">
        <span className="intro-eyebrow"><span className="live-dot" /> A universe of stories</span>
        <span className="intro-monogram">MH</span>
        <h1 id="intro-title">Every universe.<br /><em>One destination.</em></h1>
        <p>Discover the films and series that bring Marvel stories to life.</p>
        <button className="button button-primary intro-cta" onClick={enter}>
          Enter Marvel Hub <ArrowUpRight size={16} />
        </button>
        <span className="intro-footnote">An independent fan-made discovery guide</span>
      </div>
    </div>
  );
}
