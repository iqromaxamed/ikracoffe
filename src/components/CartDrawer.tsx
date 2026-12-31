"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    totalItems,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  const deliveryFee = subtotal > 0 && subtotal < 25 ? 3.5 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    closeCart();
    window.setTimeout(() => setCheckedOut(false), 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-espresso/65 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream-soft text-espresso shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-coffee/10 bg-cream px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-cream">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-espresso">
                    Your Order
                  </h2>
                  <p className="text-xs text-coffee/65">
                    {totalItems} {totalItems === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping cart"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-coffee/15 text-coffee transition hover:border-espresso hover:bg-espresso hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-caramel/15 text-caramel">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                    Order Confirmed
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-coffee/75">
                    Thank you for choosing IKRASHOP. Our baristas are preparing
                    your coffee with care.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-primary mt-7"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cream text-coffee/45">
                    <ShoppingBag className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-coffee/70">
                    Discover our single-origin espressos, silky lattes, and
                    signature cold brews.
                  </p>
                  <Link
                    href="/menu"
                    onClick={handleClose}
                    className="btn-primary mt-7"
                  >
                    Explore Coffee Menu
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-coffee/10 bg-white p-3.5 shadow-sm"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate font-serif text-base font-semibold text-espresso">
                              {product.name}
                            </h3>
                            <p className="text-xs text-coffee/60">
                              {product.category} · {product.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-lg p-1.5 text-coffee/45 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-full border border-coffee/15 bg-cream-soft p-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-espresso transition hover:bg-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-espresso">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-espresso transition hover:bg-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-espresso">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && !checkedOut && (
              <div className="border-t border-coffee/10 bg-white px-6 py-5 space-y-4">
                {subtotal < 25 && (
                  <div className="rounded-xl bg-cream/70 px-3.5 py-2.5 text-xs text-coffee">
                    Add{" "}
                    <span className="font-bold text-espresso">
                      ${(25 - subtotal).toFixed(2)}
                    </span>{" "}
                    more for complimentary local delivery.
                  </div>
                )}

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-coffee/75">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-coffee/75">
                    <span>Delivery</span>
                    <span>
                      {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-coffee/10 pt-2.5 text-base font-bold text-espresso">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="btn-primary w-full"
                  >
                    Place Order · ${total.toFixed(2)}
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-coffee/60 transition hover:text-espresso py-1"
                  >
                    Clear cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
