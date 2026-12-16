"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { getErrorMessage, useApp } from "@/components/providers";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const { authConfigured, signIn, signUp, resetPassword } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [pending, setPending] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const signingUp = mode === "sign-up";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    if (!authConfigured) {
      setError("Sign in is unavailable until Supabase is configured. See the setup guide.");
      return;
    }
    if (password.length < 8 && !resetMode) {
      setError("Your password must be at least 8 characters.");
      return;
    }
    setPending(true);
    try {
      if (resetMode) {
        await resetPassword(email);
        setMessage("If an account exists for that email, a password reset link is on its way.");
      } else if (signingUp) {
        await signUp(email, password, displayName.trim());
        setMessage("Your account is ready. Check your email if confirmation is enabled.");
      } else {
        await signIn(email, password);
        setMessage("You’re signed in. Taking you back to your collection…");
        router.push("/settings");
      }
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-layout">
      <div className="auth-art">
        <div className="auth-art-ring ring-one" />
        <div className="auth-art-ring ring-two" />
        <span className="auth-art-mark">MH</span>
        <p className="eyebrow">Your multiverse, in one place</p>
        <h2>Keep every<br /><em>story close.</em></h2>
        <p className="auth-art-copy">Build a watchlist across studios, universes, and eras.</p>
        <span className="auth-art-caption">MARVEL HUB / MEMBER ACCESS</span>
      </div>
      <div className="auth-panel">
        <span className="section-index">MEMBER ACCESS</span>
        <h1>{resetMode ? "Reset password" : signingUp ? "Create your account" : "Welcome back"}</h1>
        <p className="auth-lead">
          {resetMode
            ? "We’ll send a secure reset link to your inbox."
            : signingUp
              ? "Save the titles you love and track your own journey."
              : "Sign in to pick up where your next watch left off."}
        </p>
        {!authConfigured && (
          <div className="notice notice-info" role="status">
            <ShieldCheck size={17} />
            <span>Supabase isn’t configured yet. Add the public URL and anon key from <code>.env.local</code> to enable accounts.</span>
          </div>
        )}
        <form className="auth-form" onSubmit={submit}>
          {signingUp && !resetMode && (
            <label className="form-field">
              <span>Display name</span>
              <input autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} required maxLength={60} />
            </label>
          )}
          <label className="form-field">
            <span>Email address</span>
            <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          {!resetMode && (
            <label className="form-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete={signingUp ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
              />
              <small>Use at least 8 characters.</small>
            </label>
          )}
          {error && <p className="form-message form-error" role="alert">{error}</p>}
          {message && <p className="form-message form-success" role="status">{message}</p>}
          <button className="button button-primary auth-submit" type="submit" disabled={pending || !authConfigured}>
            {pending ? "Please wait…" : resetMode ? "Send reset link" : signingUp ? "Create account" : "Sign in"}
            <ArrowUpRight size={16} />
          </button>
        </form>
        {!signingUp && !resetMode && (
          <button className="text-button forgot-link" onClick={() => { setResetMode(true); setError(""); setMessage(""); }}>
            Forgot your password?
          </button>
        )}
        {resetMode && (
          <button className="text-button forgot-link" onClick={() => { setResetMode(false); setError(""); setMessage(""); }}>
            Back to sign in
          </button>
        )}
        {!resetMode && (
          <p className="auth-switch">
            {signingUp ? "Already have an account?" : "New to Marvel Hub?"}{" "}
            <Link href={signingUp ? "/sign-in" : "/sign-up"}>
              {signingUp ? "Sign in" : "Create an account"} <ArrowUpRight size={13} />
            </Link>
          </p>
        )}
        <p className="auth-privacy"><Mail size={14} /> Your account stays yours. We never sell personal data.</p>
      </div>
    </div>
  );
}
