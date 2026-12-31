"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Search, X } from "lucide-react";
import {
  COFFEE_CATEGORIES,
  COFFEE_PRODUCTS,
  type CoffeeCategory,
} from "@/data/coffeeData";
import { ProductCard } from "./ProductCard";

interface CoffeeMenuClientProps {
  initialCategory?: CoffeeCategory;
  showHeader?: boolean;
}

export function CoffeeMenuClient({
  initialCategory = "All",
  showHeader = false,
}: CoffeeMenuClientProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CoffeeCategory>(initialCategory);
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COFFEE_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.notes.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {showHeader && (
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-caramel" />
              Curated Selection
            </span>
            <h2 className="section-heading mt-3">Our Signature Coffee Menu</h2>
          </div>
          <p className="max-w-md text-sm text-coffee/75">
            Explore all 15 handcrafted beverages—filtered by brew style or
            searched by flavor note.
          </p>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-coffee/10 bg-white p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        {/* Category pills */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter coffee menu by category"
        >
          {COFFEE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "bg-cream-soft text-coffee hover:bg-cream hover:text-espresso"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-category-pill"
                    className="absolute inset-0 rounded-full bg-espresso"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coffee, latte, cocoa..."
            aria-label="Search coffee products"
            className="w-full rounded-full border border-coffee/15 bg-cream-soft py-2.5 pl-11 pr-10 text-sm text-espresso placeholder:text-coffee/45 focus:border-caramel focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-coffee/50 hover:bg-cream hover:text-espresso"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 flex items-center justify-between text-xs font-medium uppercase tracking-widest text-coffee/60">
        <span>
          Showing {filteredProducts.length} of {COFFEE_PRODUCTS.length} drinks
        </span>
        {(selectedCategory !== "All" || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="text-caramel hover:text-espresso transition-colors"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-coffee/20 bg-white/70 px-6 py-16 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-caramel">
              <Coffee className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso">
              No coffee matches found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-coffee/70">
              We couldn&apos;t find any drink matching &ldquo;{query}&rdquo;.
              Try another keyword or explore the full menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="btn-primary mt-6"
            >
              Show All 15 Drinks
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
