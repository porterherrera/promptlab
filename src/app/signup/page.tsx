"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);

    // In production, this would create a Stripe Checkout session
    // and redirect the user to Stripe's hosted payment page.
    await new Promise((r) => setTimeout(r, 1500));

    setSubmitted(true);
    setLoading(false);
  }

  return (
    <div className="flex flex-col min-h-screen items-center justify-center px-6">
      <Link
        href="/"
        className="text-xl font-bold tracking-tight mb-12"
      >
        <span className="text-accent">Prompt</span>Lab
      </Link>

      <div className="glass-card glow p-8 w-full max-w-md">
        {submitted ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">&#10003;</div>
            <h2 className="text-xl font-bold mb-2">You&apos;re in!</h2>
            <p className="text-sm text-foreground/50 mb-6">
              Check your email for a link to set up your account. Your 7-day
              free trial starts now.
            </p>
            <Link href="/app" className="btn-primary inline-block">
              Go to App
            </Link>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-2 text-center">
              Start Your Free Trial
            </h2>
            <p className="text-sm text-foreground/50 text-center mb-8">
              7 days free, then $15/month. Cancel anytime.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs text-foreground/50 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-foreground/5 border border-foreground/10 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-accent transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="btn-primary w-full text-center disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? "Setting up..." : "Continue to Payment"}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-foreground/5">
              <div className="space-y-3 text-xs text-foreground/40">
                <div className="flex items-center gap-2">
                  <span className="text-accent">&#10003;</span>
                  Unlimited prompt comparisons
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">&#10003;</span>
                  All models: Claude, GPT-4.1, Grok
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">&#10003;</span>
                  Cancel anytime — no questions asked
                </div>
              </div>
            </div>

            <p className="text-xs text-foreground/20 text-center mt-6">
              By signing up you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </>
        )}
      </div>

      <Link
        href="/"
        className="mt-8 text-sm text-foreground/30 hover:text-foreground/50 transition-colors"
      >
        &larr; Back to home
      </Link>
    </div>
  );
}
