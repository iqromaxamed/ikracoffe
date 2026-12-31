import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  Eye,
  Heart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { IkraLogo } from "@/components/IkraLogo";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About IKRASHOP | Our Story, Mission & Coffee Philosophy",
  description:
    "Discover the story behind IKRASHOP, our direct-trade roasting philosophy, mission, vision, and commitment to luxury coffee hospitality.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream pt-20 text-espresso">
      {/* HERO HEADER */}
      <section className="relative overflow-hidden bg-espresso py-20 lg:py-28 text-cream">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/about-interior.jpg"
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
            <IkraLogo variant="light" size="lg" showTagline />
          </div>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            About IKRASHOP
          </h1>
          <p className="mt-5 text-base leading-relaxed text-cream/80 sm:text-lg">
            Born from a passion for timeless hospitality and single-origin
            excellence, IKRASHOP reimagines the modern coffee house as a quiet
            international sanctuary.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 lg:py-24 bg-cream-soft">
        <div className="container-luxury grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-luxury-lg">
                <img
                  src="/images/about-interior.jpg"
                  alt="IKRASHOP architectural luxury coffee shop interior"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-coffee/10 bg-white p-5 shadow-card sm:absolute sm:-bottom-8 sm:-right-6 sm:mt-0 sm:max-w-xs">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-caramel text-white font-serif text-lg font-bold">
                  12+
                </span>
                <div>
                  <p className="font-serif text-base font-semibold text-espresso">
                    Partner Farms Worldwide
                  </p>
                  <p className="text-xs text-coffee/65">
                    Ethiopia, Colombia, Guatemala & Yemen
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 lg:pl-6 space-y-6">
            <span className="eyebrow">
              <span className="h-px w-8 bg-caramel" />
              Our Story
            </span>
            <h2 className="section-heading">
              Crafted Slowly, Shared Warmly
            </h2>
            <p className="text-sm leading-relaxed text-coffee/80 sm:text-base">
              IKRASHOP began with a simple observation: great coffee deserves
              the same reverence, architecture, and unhurried joy as fine dining.
              What started as a small tasting room dedicated to precision
              espresso has grown into a beloved specialty brand celebrated for
              clean roasting profiles and heartfelt service.
            </p>
            <p className="text-sm leading-relaxed text-coffee/80 sm:text-base">
              Every morning before dawn, our baristas calibrate grind size,
              water mineral balance, and extraction time so that your very first
              sip carries velvety sweetness, deep cocoa aromatics, and a warm
              finish that lingers long after the cup is empty.
            </p>
            <div className="pt-2">
              <Link href="/menu" className="btn-primary">
                Explore Our Coffee
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="container-luxury">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-[2rem] bg-espresso p-9 text-cream shadow-luxury">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-caramel/20 text-caramel-light">
                  <Compass className="h-6 w-6" />
                </span>
                <span className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-caramel-light">
                  Our Mission
                </span>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Elevate Every Daily Ritual
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
                  To source ethically harvested specialty beans directly from
                  dedicated farmers, roast them with scientific precision, and
                  serve every guest in an environment that radiates warmth,
                  clarity, and refined luxury.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-[2rem] border border-coffee/10 bg-white p-9 text-espresso shadow-luxury">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-caramel">
                  <Eye className="h-6 w-6" />
                </span>
                <span className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-caramel">
                  Our Vision
                </span>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-espresso">
                  A Timeless Global Coffee House
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-coffee/75 sm:text-base">
                  To become an international emblem of coffee craftsmanship—
                  where heritage brewing traditions like Turkish coffee meet
                  modern specialty espresso culture, inspiring connection across
                  every neighborhood we serve.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* COFFEE PHILOSOPHY */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container-luxury grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6 space-y-6">
            <span className="eyebrow">
              <span className="h-px w-8 bg-caramel" />
              Our Coffee Philosophy
            </span>
            <h2 className="section-heading">
              Respect the Bean, Honor the Moment
            </h2>
            <p className="text-sm leading-relaxed text-coffee/80 sm:text-base">
              We believe specialty coffee should never feel intimidating. Behind
              every velvety rosetta cappuccino or crisp 18-hour cold brew stands
              transparent sourcing, gentle drum roasting, and genuine human
              kindness.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Quality First",
                  desc: "Cupped daily for clarity, aroma, sweetness, and balance.",
                },
                {
                  icon: Heart,
                  title: "Warm Hospitality",
                  desc: "Every guest welcomed by name, never rushed.",
                },
                {
                  icon: Sparkles,
                  title: "Seasonal Purity",
                  desc: "House-made syrups with real vanilla, cacao, and caramel.",
                },
                {
                  icon: Award,
                  title: "Ethical Trade",
                  desc: "Fair long-term partnerships with smallholder growers.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-coffee/10 bg-cream-soft p-4"
                >
                  <Icon className="h-5 w-5 text-caramel" />
                  <h4 className="mt-3 font-serif text-lg font-semibold text-espresso">
                    {title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-coffee/70">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] shadow-luxury-lg">
              <img
                src="/images/about-barista.jpg"
                alt="Master barista pouring silky microfoam into ceramic cup"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CUSTOMERS LOVE IKRASHOP + SATISFACTION */}
      <section className="bg-espresso py-20 lg:py-24 text-cream">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center text-caramel-light">
              <span className="h-px w-8 bg-caramel-light" />
              Trust & Satisfaction
              <span className="h-px w-8 bg-caramel-light" />
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              Why Customers Love IKRASHOP
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: "50K+", label: "Cups Crafted Yearly" },
              { number: "98%", label: "Customer Satisfaction" },
              { number: "15", label: "Signature Beverages" },
              { number: "10 Days", label: "Max Roast Age Served" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07}>
                <div className="rounded-3xl border border-cream/10 bg-coffee/60 p-8 text-center">
                  <p className="font-serif text-4xl font-semibold text-caramel-light sm:text-5xl">
                    {stat.number}
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-cream/70">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/menu" className="btn-primary">
              Explore Our Coffee
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
