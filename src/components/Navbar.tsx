"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { IkraLogo } from "./IkraLogo";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Coffee Menu" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart, lastAdded } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroPage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const darkHeader = isHeroPage && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-espresso/95 py-3 shadow-luxury backdrop-blur-md border-b border-cream/10"
            : darkHeader
            ? "bg-gradient-to-b from-espresso/80 via-espresso/40 to-transparent py-5"
            : "bg-espresso py-4 shadow-md border-b border-cream/10"
        }`}
      >
        <div className="container-luxury flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-full"
            aria-label="IKRASHOP Home"
          >
            <IkraLogo variant="light" size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 rounded-full border border-cream/10 bg-white/5 px-2 py-1.5 backdrop-blur-sm"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "text-cream/80 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-caramel"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart (${totalItems} items)`}
              className="group relative inline-flex items-center gap-2 rounded-full border border-cream/20 bg-white/5 px-3.5 py-2 text-sm font-medium text-cream backdrop-blur-sm transition-all duration-300 hover:border-caramel hover:bg-caramel hover:text-white"
            >
              <ShoppingBag className="h-4 w-4 transition-transform group-hover:scale-105" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-caramel px-1.5 text-[11px] font-bold text-white transition-colors group-hover:bg-espresso">
                {totalItems}
              </span>
            </button>

            <Link
              href="/menu"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-cream px-5 py-2 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-caramel hover:text-white"
            >
              Order Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:border-caramel hover:text-caramel lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Added to cart toast notification */}
      <AnimatePresence>
        {lastAdded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-caramel/40 bg-espresso px-5 py-3.5 text-sm text-cream shadow-luxury-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-caramel/20 text-caramel-light">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-white">Added to cart</p>
              <p className="text-xs text-cream/75">{lastAdded}</p>
            </div>
            <button
              type="button"
              onClick={openCart}
              className="ml-2 rounded-full bg-caramel px-3 py-1 text-xs font-semibold text-white transition hover:bg-caramel-dark"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col bg-espresso p-6 text-cream shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-cream/10 pb-5">
                <IkraLogo variant="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-caramel hover:text-caramel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        active
                          ? "bg-caramel text-white"
                          : "text-cream/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-cream/10 pt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCart();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-cream py-3 text-sm font-semibold text-espresso transition hover:bg-caramel hover:text-white"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shopping Cart ({totalItems})
                </button>
                <p className="text-center text-xs text-cream/50">
                  Crafted with passion · Served with love
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
