"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coffee,
  Flame,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/coffeeData";

const ICON_MAP = {
  coffee: Coffee,
  flame: Flame,
  truck: Truck,
  sparkles: Sparkles,
  calendar: Calendar,
  sliders: SlidersHorizontal,
};

export function ServicesGrid() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-coffee/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-espresso/10">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/10 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-4 left-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-caramel text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl font-semibold text-espresso transition-colors group-hover:text-caramel-dark">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-coffee/75">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-4 border-t border-coffee/10">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-espresso transition-colors hover:text-caramel"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeService.title}
          >
            <div
              className="absolute inset-0 bg-espresso/70 backdrop-blur-sm"
              onClick={() => setActiveService(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white text-espresso shadow-luxury-lg max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-espresso/80 text-cream backdrop-blur-sm transition hover:bg-caramel"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-espresso">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="eyebrow text-caramel-light">
                    IKRASHOP Signature Service
                  </span>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-white">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm leading-relaxed text-coffee/80 sm:text-base">
                  {activeService.details}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-espresso"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    onClick={() => setActiveService(null)}
                    className="btn-primary"
                  >
                    Inquire Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="btn-secondary-light"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
