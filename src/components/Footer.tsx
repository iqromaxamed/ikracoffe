"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
} from "lucide-react";
import { IkraLogo } from "./IkraLogo";
import { BRAND_CONTACT } from "@/data/coffeeData";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      {/* Subtle decorative radial glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-caramel/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-luxury relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="IKRASHOP Home">
              <IkraLogo variant="light" size="md" showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-cream/70">
              An international specialty coffee house devoted to single-origin
              sourcing, small-batch roasting, and quiet luxury hospitality.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
                { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
                { label: "Twitter", href: "https://twitter.com", Icon: Twitter },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/75 transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About IKRASHOP" },
                { href: "/services", label: "Services" },
                { href: "/menu", label: "Coffee Menu" },
                { href: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-caramel-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white">
              Visit & Contact
            </h3>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <span>{BRAND_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-caramel" />
                <a
                  href={`tel:${BRAND_CONTACT.phone}`}
                  className="hover:text-white transition"
                >
                  {BRAND_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-caramel" />
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="hover:text-white transition"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <span>Mon–Fri: 7 AM – 8:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white">
              Journal & Offers
            </h3>
            <p className="text-sm leading-relaxed text-cream/70">
              Receive seasonal single-origin drops and exclusive tasting
              invitations.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
              <div className="flex items-center rounded-full border border-cream/20 bg-white/5 p-1 focus-within:border-caramel">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-cream/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-caramel text-white transition hover:bg-caramel-dark"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {status === "error" && (
                <p className="text-xs text-amber-300">
                  Please enter a valid email address.
                </p>
              )}
              {status === "success" && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Welcome to the IKRASHOP circle.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-7 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} IKRASHOP Coffee Roasters. All rights reserved.</p>
          <p className="tracking-wider uppercase">
            Roasted with Passion · Served with Love
          </p>
        </div>
      </div>
    </footer>
  );
}
