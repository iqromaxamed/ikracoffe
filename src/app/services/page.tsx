import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IkraLogo } from "@/components/IkraLogo";
import { ServicesGrid } from "@/components/ServicesGrid";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services | IKRASHOP Specialty Coffee & Events",
  description:
    "Explore IKRASHOP services including Coffee Shop Experience, Espresso & Cappuccino, Fresh Coffee Delivery, Coffee Catering, Private Coffee Events, and Custom Coffee Orders.",
};

export default function ServicesPage() {
  return (
    <div className="bg-cream pt-20 text-espresso">
      {/* Header */}
      <section className="relative overflow-hidden bg-espresso py-20 lg:py-28 text-cream">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/service-catering.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/85 to-espresso/75"
          aria-hidden="true"
        />

        <div className="container-luxury relative z-10 max-w-3xl text-center">
          <div className="mb-6 flex justify-center">
            <IkraLogo variant="light" size="md" />
          </div>
          <span className="eyebrow justify-center text-caramel-light">
            Hospitality & Craft
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Signature Services
          </h1>
          <p className="mt-5 text-base leading-relaxed text-cream/80 sm:text-lg">
            From unhurried mornings in our flagship lounge to bespoke mobile
            espresso bars for luxury celebrations, IKRASHOP brings artistry to
            every gathering.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-24 bg-cream-soft">
        <div className="container-luxury">
          <ServicesGrid />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-cream">
        <div className="container-luxury">
          <Reveal className="flex flex-col items-center justify-between gap-8 rounded-[2rem] bg-espresso px-8 py-14 text-center text-cream shadow-luxury-lg lg:flex-row lg:px-14 lg:text-left">
            <div className="max-w-xl">
              <span className="eyebrow text-caramel-light">
                Bespoke Bookings
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Planning a Private Event or Custom Roast?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/75 sm:text-base">
                Speak directly with our hospitality team to tailor a menu,
                mobile espresso bar, or corporate coffee subscription.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/menu" className="btn-secondary-dark">
                View Coffee Menu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
