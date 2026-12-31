"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Clock,
  Coffee,
  Flame,
  Leaf,
  Quote,
  Star,
} from "lucide-react";
import {
  COFFEE_PRODUCTS,
  TESTIMONIALS,
  WHY_CHOOSE_FEATURES,
} from "@/data/coffeeData";
import { IkraLogo } from "@/components/IkraLogo";
import { ProductCard } from "@/components/ProductCard";
import { OfferBanner } from "@/components/OfferBanner";
import { HomeNewsletter } from "@/components/HomeNewsletter";
import { Reveal } from "@/components/MotionPrimitives";

const FEATURED = COFFEE_PRODUCTS.filter((p) => p.featured).slice(0, 6);
const POPULAR = COFFEE_PRODUCTS.filter((p) => p.popular).slice(0, 4);

const FEATURE_ICONS = [Leaf, Flame, Coffee, Award];

export default function HomePage() {
  return (
    <div className="bg-cream text-espresso">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso pt-24 pb-20">
        {/* Background photography */}
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-coffee.jpg"
            alt="Freshly poured specialty espresso with velvety golden crema on a luxury dark walnut bar"
            className="h-full w-full object-cover object-right"
          />
          {/* Rich layered editorial overlay for crisp typography contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/40"
            aria-hidden="true"
          />
        </motion.div>

        <div className="container-luxury relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-cream/20 bg-white/5 px-4 py-2 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-caramel animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/90">
                IKRASHOP · International Specialty Roasters
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Discover the Perfect{" "}
              <span className="italic text-caramel-light">Taste</span> of
              Coffee.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            >
              Experience premium coffee, crafted with passion and served with
              love. Single-origin beans roasted weekly and pulled to perfection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link href="/menu" className="btn-primary">
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/menu#full-menu" className="btn-secondary-dark">
                Order Now
              </Link>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/15 pt-7"
            >
              {[
                { value: "15+", label: "Signature Drinks" },
                { value: "100%", label: "Arabica Reserve" },
                { value: "4.9/5", label: "Guest Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl font-semibold text-caramel-light sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-cream/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* BRAND SIGNATURE STRIP */}
      <section className="border-b border-coffee/10 bg-cream-soft py-12">
        <div className="container-luxury flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <IkraLogo variant="dark" size="md" showTagline />
          <p className="max-w-xl font-serif text-lg italic leading-relaxed text-coffee/80">
            &ldquo;From high-altitude farms to your morning porcelain cup, every
            pour is a quiet celebration of aroma, warmth, and craft.&rdquo;
          </p>
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-espresso transition-colors hover:text-caramel"
          >
            Our Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FEATURED COFFEE PRODUCTS */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="container-luxury">
          <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">
                <span className="h-px w-8 bg-caramel" />
                Barista Signatures
              </span>
              <h2 className="section-heading mt-3">Featured Coffee Creations</h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-semibold text-espresso transition-colors hover:text-caramel"
            >
              View Full 15-Drink Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COFFEE SECTION (Editorial Split Highlight) */}
      <section className="bg-espresso py-20 lg:py-24 text-cream">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="eyebrow text-caramel-light">
                <span className="h-px w-8 bg-caramel-light" />
                Most Loved Daily
              </span>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Popular Coffee Favorites
              </h2>
              <p className="text-sm leading-relaxed text-cream/75 sm:text-base">
                The classics our regulars return for every morning—pulled with
                our signature velvet crema, organic microfoam, and balanced
                roast sweetness.
              </p>

              <div className="relative overflow-hidden rounded-3xl border border-cream/10">
                <img
                  src="/images/about-barista.jpg"
                  alt="Artisan barista pouring silky rosetta latte art"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <Link href="/menu" className="btn-primary">
                Order Popular Drinks
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {POPULAR.map((drink, i) => (
                <Reveal key={drink.id} delay={i * 0.08}>
                  <div className="group flex h-full flex-col rounded-3xl border border-cream/10 bg-coffee/70 p-4 transition-all duration-300 hover:border-caramel/50 hover:bg-coffee">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <img
                        src={drink.image}
                        alt={drink.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-white">
                        {drink.name}
                      </h3>
                      <span className="font-serif text-lg font-bold text-caramel-light">
                        ${drink.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-cream/70">
                      {drink.notes}
                    </p>
                    <Link
                      href="/menu"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-caramel-light transition hover:text-white"
                    >
                      View in Menu
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE IKRASHOP */}
      <section className="py-20 lg:py-24 bg-cream-soft">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-caramel" />
              The IKRASHOP Difference
              <span className="h-px w-8 bg-caramel" />
            </span>
            <h2 className="section-heading mt-3">Why Choose IKRASHOP</h2>
            <p className="mt-4 text-sm leading-relaxed text-coffee/75 sm:text-base">
              We obsess over every degree, gram, and second—so every cup feels
              unhurried, aromatic, and unmistakably refined.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_FEATURES.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx];
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="group flex h-full flex-col rounded-3xl border border-coffee/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel/35 hover:shadow-card-hover">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-caramel transition-colors group-hover:bg-espresso group-hover:text-caramel-light">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="text-right">
                        <p className="font-serif text-2xl font-bold text-espresso">
                          {item.stat}
                        </p>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-coffee/55">
                          {item.statLabel}
                        </p>
                      </div>
                    </div>
                    <h3 className="mt-6 font-serif text-xl font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-coffee/75">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS SECTION */}
      <OfferBanner />

      {/* CUSTOMER TESTIMONIALS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-caramel" />
              Guest Reflections
              <span className="h-px w-8 bg-caramel" />
            </span>
            <h2 className="section-heading mt-3">Loved by Coffee Connoisseurs</h2>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08}>
                <div className="relative flex h-full flex-col rounded-3xl border border-coffee/10 bg-cream-soft p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <Quote className="h-9 w-9 text-caramel/30" />
                  <div className="mt-3 flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-caramel text-caramel"
                      />
                    ))}
                  </div>
                  <p className="mt-5 flex-1 font-serif text-lg leading-relaxed text-espresso">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-7 flex items-center justify-between border-t border-coffee/10 pt-5">
                    <div>
                      <p className="font-semibold text-espresso">{t.name}</p>
                      <p className="text-xs text-coffee/65">
                        {t.role} · {t.location}
                      </p>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-coffee">
                      {t.favoriteDrink}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SUBSCRIPTION */}
      <HomeNewsletter />

      {/* Subtle quick visit ribbon */}
      <section className="border-t border-coffee/10 bg-cream py-8">
        <div className="container-luxury flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-medium uppercase tracking-[0.2em] text-coffee/75">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-caramel" />
            Open Daily From 7:00 AM
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-caramel sm:inline-block" />
          <span>248 Mercer Street · SoHo, New York</span>
          <span className="hidden h-1 w-1 rounded-full bg-caramel sm:inline-block" />
          <Link
            href="/contact"
            className="text-caramel font-semibold hover:text-espresso transition-colors"
          >
            Reserve a Tasting Table →
          </Link>
        </div>
      </section>
    </div>
  );
}
