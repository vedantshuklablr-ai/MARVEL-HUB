"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Moon, RotateCcw, Sun, UserRound } from "lucide-react";
import { useApp } from "@/components/providers";
import type { User } from "@supabase/supabase-js";

export default function SettingsPage() {
  const { user, authReady, authConfigured, theme, setTheme, preferenceError, updateDisplayName, signOut } = useApp();

  if (!authReady) return <section className="page-shell standard-page"><p className="notice-inline">Loading settings…</p></section>;

  return (
    <section className="page-shell standard-page settings-page">
      <div className="page-heading"><span className="section-index">PREFERENCES / ACCOUNT</span><h1>Settings.</h1><p>Make Marvel Hub feel like yours.</p></div>
      <div className="settings-grid">
        <section className="settings-card">
          <div className="settings-card-heading"><span className="settings-icon"><Sun size={17} /></span><div><h2>Appearance</h2><p>Choose the atmosphere you prefer.</p></div></div>
          <div className="theme-options" role="group" aria-label="Color theme">
            <button className={`theme-option ${theme === "dark" ? "selected" : ""}`} onClick={() => setTheme("dark")} aria-pressed={theme === "dark"}><Moon size={18} /><span>Dark</span>{theme === "dark" && <Check size={15} />}</button>
            <button className={`theme-option ${theme === "light" ? "selected" : ""}`} onClick={() => setTheme("light")} aria-pressed={theme === "light"}><Sun size={18} /><span>Light</span>{theme === "light" && <Check size={15} />}</button>
          </div>
          {preferenceError && <p className="form-message form-error" role="alert">{preferenceError}</p>}
          <p className="settings-footnote">Your preference applies instantly and is saved on this device. When signed in, it is also saved to your account.</p>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading"><span className="settings-icon"><UserRound size={17} /></span><div><h2>Account details</h2><p>Update how you appear in your collection.</p></div></div>
          {!authConfigured ? (
            <div className="notice notice-info">Connect Supabase to create and manage an account.</div>
          ) : !user ? (
            <div className="notice notice-info">You’re browsing as a guest. <Link href="/sign-in">Sign in <ArrowUpRight size={12} /></Link> to manage your account and personal collection.</div>
          ) : (
            <AccountSettings user={user} updateDisplayName={updateDisplayName} signOut={signOut} />
          )}
        </section>

        <section className="settings-card">
          <div className="settings-card-heading"><span className="settings-icon"><RotateCcw size={17} /></span><div><h2>Replay the intro</h2><p>Take another look at the Marvel Hub welcome.</p></div></div>
          <p className="settings-footnote">The introduction appears once per browser session, not on every page load.</p>
          <button className="button button-outline" onClick={() => { sessionStorage.removeItem("marvel-hub:intro-seen"); window.dispatchEvent(new Event("marvel-hub:replay-intro")); }}>Replay introduction <ArrowUpRight size={15} /></button>
        </section>
      </div>
    </section>
  );
}

function AccountSettings({
  user,
  updateDisplayName,
  signOut,
}: {
  user: User;
  updateDisplayName: (displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
}) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState((user.user_metadata?.display_name as string | undefined) ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function saveAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setMessage("");
    try {
      await updateDisplayName(displayName.trim());
      setMessage("Your display name has been updated.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not update your account.");
    } finally {
      setPending(false);
    }
  }

  async function handleSignOut() {
    setError("");
    try {
      await signOut();
      router.push("/");
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : "Could not sign out.");
    }
  }

  return (
    <>
      <form className="auth-form settings-form" onSubmit={saveAccount}>
        <label className="form-field"><span>Email address</span><input value={user.email ?? ""} readOnly /></label>
        <label className="form-field"><span>Display name</span><input value={displayName} onChange={(event) => setDisplayName(event.target.value)} maxLength={60} required /></label>
        {error && <p className="form-message form-error" role="alert">{error}</p>}
        {message && <p className="form-message form-success" role="status">{message}</p>}
        <button className="button button-primary" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
      </form>
      <button className="text-button signout-link" onClick={() => void handleSignOut()}>Sign out</button>
    </>
  );
}
