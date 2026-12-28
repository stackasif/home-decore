"use client";

import { useState } from "react";
import Link from "next/link";
import { FiCheck } from "react-icons/fi";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-6 py-14">
      <div className="w-full max-w-md border border-border bg-cream p-8 sm:p-10">
        <Link href="/" className="font-serif text-2xl tracking-[0.22em] text-charcoal block mb-8">
          AURELIA
        </Link>
        {sent ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-olive/15 text-olive">
              <FiCheck className="h-6 w-6" />
            </div>
            <h1 className="font-serif text-3xl mb-2">Check Your Inbox (Demo)</h1>
            <p className="text-xs text-taupe mb-6">
              If this were a live app, a password reset link would be sent to{" "}
              <span className="text-charcoal font-medium">{email}</span>.
            </p>
            <Link href="/login" className="btn-primary w-full">
              Return to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h1 className="font-serif text-4xl text-charcoal mb-2">Reset Password</h1>
            <p className="text-xs text-taupe mb-7">
              Enter your email address to simulate receiving a password reset link.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label-luxury">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-luxury"
                  placeholder="you@example.com"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Send Reset Link (Demo)
              </button>
            </form>
            <p className="mt-6 text-center text-xs">
              <Link href="/login" className="text-taupe underline hover:text-charcoal">
                Back to Sign In
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
