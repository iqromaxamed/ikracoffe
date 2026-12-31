"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";

export function OfferBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("IKRA15").catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 lg:py-24 bg-cream">
      <div className="container-luxury">
        <div className="grid overflow-hidden rounded-[2rem] bg-espresso text-cream shadow-luxury-lg lg:grid-cols-12">
          {/* Left visual */}
          <div className="relative min-h-[280px] lg:col-span-6 lg:min-h-[420px]">
            <img
              src="/images/offer-beans.jpg"
              alt="IKRASHOP freshly roasted single-origin Arabica coffee beans"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-espresso"
              aria-hidden="true"
            />
            <span className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-caramel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg">
              <Sparkles className="h-3.5 w-3.5" />
              Limited Offer
            </span>
          </div>

          {/* Right copy */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
            <span className="eyebrow text-caramel-light">
              <span className="h-px w-8 bg-caramel-light" />
              Special Seasonal Privilege
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Enjoy 15% Off Your First Specialty Order
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
              Indulge in our signature single-origin espressos, silky caramel
              macchiatos, or freshly roasted whole beans—delivered warm and
              aromatic to your door.
            </p>

            {/* Promo Code Pill */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-full border border-caramel/45 bg-white/5 pl-5 pr-2 py-2">
                <span className="text-xs uppercase tracking-widest text-cream/60">
                  Code
                </span>
                <span className="font-mono text-base font-bold tracking-widest text-caramel-light">
                  IKRA15
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-caramel px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-caramel-dark"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/menu" className="btn-primary">
                Order With 15% Off
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary-dark">
                Explore Catering
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
