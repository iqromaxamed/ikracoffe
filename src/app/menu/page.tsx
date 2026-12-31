import React from "react";
import type { Metadata } from "next";
import { IkraLogo } from "@/components/IkraLogo";
import { CoffeeMenuClient } from "@/components/CoffeeMenuClient";

export const metadata: Metadata = {
  title: "Coffee Menu | IKRASHOP Specialty Drinks",
  description:
    "Browse all 15 handcrafted beverages at IKRASHOP including Espresso, Cappuccino, Caffe Latte, Iced Latte, Mocha, Caramel Macchiato, Turkish Coffee, Cold Brew, Matcha Latte, and Frappuccino.",
};

export default function MenuPage() {
  return (
    <div className="bg-cream pt-20 text-espresso">
      {/* Header */}
      <section className="relative overflow-hidden bg-espresso py-20 lg:py-24 text-cream">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/offer-beans.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/85 to-espresso/75"
          aria-hidden="true"
        />

        <div className="container-luxury relative z-10 max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <IkraLogo variant="light" size="md" />
          </div>
          <span className="eyebrow justify-center text-caramel-light">
            Handcrafted To Order
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Coffee Menu
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cream/80 sm:text-lg">
            Fifteen refined creations—from velvety single-origin espresso to
            ceremonial matcha and chilled house frappuccinos.
          </p>
        </div>
      </section>

      {/* Interactive Menu */}
      <section id="full-menu" className="py-16 lg:py-24 bg-cream-soft">
        <div className="container-luxury">
          <CoffeeMenuClient />
        </div>
      </section>
    </div>
  );
}
