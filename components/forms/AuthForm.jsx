"use client";

// Shared login/signup form (mode switches the fields and labels).
// Demo only: submitting shows a message instead of calling an API.
import { useState } from "react";
import Link from "next/link";

export default function AuthForm({ mode }) {
  const [done, setDone] = useState(false);
  const isSignup = mode === "signup";

  function onSubmit(event) {
    event.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <div className="form-card">
        <h1>{isSignup ? "Account created" : "Welcome back"}</h1>
        <p className="form-success" role="status">
          This is a front-end demo, so no account was really {isSignup ? "created" : "signed in"}.
          Connect your auth API here when ready.
        </p>
        <Link href="/account" className="btn btn-primary btn-block">Go to account</Link>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h1>{isSignup ? "Create account" : "Sign in"}</h1>
      {isSignup ? (
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
      ) : null}
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} required minLength={8} />
      </label>
      <button type="submit" className="btn btn-primary btn-block">
        {isSignup ? "Create account" : "Sign in"}
      </button>
      <p className="form-switch">
        {isSignup ? (
          <>Already have an account? <Link href="/login">Sign in</Link></>
        ) : (
          <>New here? <Link href="/signup">Create an account</Link></>
        )}
      </p>
    </form>
  );
}
