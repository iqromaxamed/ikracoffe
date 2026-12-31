"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import type { CoffeeProduct } from "@/data/coffeeData";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: CoffeeProduct;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = React.useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-coffee/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/10">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-75"
          aria-hidden="true"
        />

        {/* Category pill */}
        <span className="absolute left-3.5 top-3.5 rounded-full bg-espresso/80 px-3 py-1 text-[11px] font-medium tracking-wide text-cream backdrop-blur-sm">
          {product.category}
        </span>

        {/* Optional badge */}
        {product.badge && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-caramel px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Size bottom left */}
        <span className="absolute bottom-3 left-3.5 text-[11px] font-medium text-cream/90">
          {product.size} · {product.notes}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-espresso transition-colors group-hover:text-caramel-dark">
            {product.name}
          </h3>
          <span className="shrink-0 font-serif text-lg font-bold text-caramel">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-coffee/75">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-coffee/10">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
              added
                ? "bg-emerald-700 text-white"
                : "bg-espresso text-cream hover:bg-caramel hover:text-white hover:shadow-lg hover:shadow-caramel/25"
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Added to Cart
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
