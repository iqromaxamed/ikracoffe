import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { IkraLogo } from "@/components/IkraLogo";
import { ContactForm } from "@/components/ContactForm";
import { BRAND_CONTACT } from "@/data/coffeeData";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact IKRASHOP | Visit Our Lounge & Get In Touch",
  description:
    "Contact IKRASHOP for specialty coffee inquiries, catering bookings, private coffee events, or visit our flagship SoHo lounge.",
};

export default function ContactPage() {
  return (
    <div className="bg-cream pt-20 text-espresso">
      {/* Header */}
      <section className="relative overflow-hidden bg-espresso py-20 lg:py-24 text-cream">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/service-experience.jpg"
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
            Connect With Us
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Contact IKRASHOP
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cream/80 sm:text-lg">
            Visit our flagship lounge, inquire about coffee catering, or send a
            note to our roasting concierge. We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-cream-soft">
        <div className="container-luxury grid gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] bg-espresso p-8 text-cream shadow-luxury sm:p-10 space-y-7">
              <div>
                <span className="eyebrow text-caramel-light">
                  Flagship Lounge
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Visit & Connect
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-caramel/20 text-caramel-light">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cream/55">
                      Email
                    </p>
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="mt-0.5 block font-medium text-white hover:text-caramel-light transition"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-caramel/20 text-caramel-light">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cream/55">
                      Phone
                    </p>
                    <a
                      href={`tel:${BRAND_CONTACT.phone}`}
                      className="mt-0.5 block font-medium text-white hover:text-caramel-light transition"
                    >
                      {BRAND_CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-caramel/20 text-caramel-light">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cream/55">
                      Location
                    </p>
                    <p className="mt-0.5 font-medium text-white">
                      {BRAND_CONTACT.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-caramel/20 text-caramel-light">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="w-full">
                    <p className="text-xs uppercase tracking-widest text-cream/55">
                      Opening Hours
                    </p>
                    <ul className="mt-2 space-y-1.5 text-cream/85">
                      {BRAND_CONTACT.hours.map((h) => (
                        <li
                          key={h.days}
                          className="flex justify-between gap-4 text-xs sm:text-sm"
                        >
                          <span>{h.days}</span>
                          <span className="font-semibold text-caramel-light">
                            {h.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-cream/10 pt-6">
                <p className="text-xs uppercase tracking-widest text-cream/55">
                  Follow IKRASHOP
                </p>
                <div className="mt-3 flex items-center gap-3">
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-caramel hover:bg-caramel hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form Column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-[2rem] bg-white p-10 shadow-card" />
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="pb-20 lg:pb-24 bg-cream-soft">
        <div className="container-luxury">
          <div className="overflow-hidden rounded-[2rem] border border-coffee/10 bg-white shadow-luxury">
            <div className="flex flex-col gap-2 border-b border-coffee/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Find Us in SoHo
                </h2>
                <p className="text-xs text-coffee/65">{BRAND_CONTACT.address}</p>
              </div>
              <a
                href="https://maps.google.com/?q=248+Mercer+Street+New+York+NY+10012"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase tracking-widest text-caramel hover:text-espresso transition-colors"
              >
                Open in Google Maps →
              </a>
            </div>
            <div className="aspect-[16/7] min-h-[300px] w-full bg-cream">
              <iframe
                title="IKRASHOP Location Map"
                src="https://www.google.com/maps?q=248+Mercer+Street+New+York+NY+10012&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
