"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

export function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-20 lg:py-24 bg-cream-soft">
      <div className="container-luxury">
        <div className="relative overflow-hidden rounded-[2rem] border border-coffee/10 bg-white px-6 py-12 text-center shadow-luxury sm:px-12 lg:px-20 lg:py-16">
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cream blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-caramel/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream text-caramel">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="section-heading mt-5">Join the IKRASHOP Journal</h2>
            <p className="mt-4 text-sm leading-relaxed text-coffee/75 sm:text-base">
              Be the first to discover limited micro-lot harvests, seasonal
              espresso creations, private cupping invitations, and member-only
              offers.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
              noValidate
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 rounded-full border border-coffee/20 bg-cream-soft px-6 py-3.5 text-sm text-espresso placeholder:text-coffee/45 focus:border-caramel focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/20"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {status === "error" && (
              <p className="mt-3 text-xs font-medium text-red-600">
                Please enter a valid email address to subscribe.
              </p>
            )}
            {status === "success" && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Thank you for subscribing! Check your inbox for 15% off your
                first order.
              </p>
            )}
            <p className="mt-4 text-xs text-coffee/50">
              No spam, ever. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
