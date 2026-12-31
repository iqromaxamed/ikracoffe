"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  useEffect(() => {
    if (serviceParam) {
      setForm((prev) => ({
        ...prev,
        subject: prev.subject || `Inquiry: ${serviceParam}`,
      }));
    }
  }, [serviceParam]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (
      form.phone.trim() &&
      !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())
    ) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please add a short subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please write at least 10 characters in your message.";
    }
    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("success");
    setForm({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-2xl border bg-cream-soft px-4 py-3.5 text-sm text-espresso placeholder:text-coffee/45 transition focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : "border-coffee/15 focus:border-caramel focus:ring-caramel/20"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-coffee/10 bg-white p-7 shadow-luxury sm:p-10 space-y-5"
    >
      <div>
        <h2 className="font-serif text-3xl font-semibold text-espresso">
          Send Us a Message
        </h2>
        <p className="mt-2 text-sm text-coffee/70">
          Questions about private tastings, coffee catering, wholesale beans, or
          your order? Our team responds within 24 hours.
        </p>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold">Message sent successfully!</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Thank you for reaching out to IKRASHOP. Our concierge team will
              reply to you shortly.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>
            Please review the highlighted fields below before sending your
            message.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-coffee/80"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="Elena Vance"
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-coffee/80"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="elena@example.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-coffee/80"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (212) 555-0148"
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-coffee/80"
          >
            Subject *
          </label>
          <input
            id="subject"
            type="text"
            value={form.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            placeholder="Coffee Catering Inquiry"
            className={inputClass(Boolean(errors.subject))}
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-coffee/80"
        >
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your event, custom roast request, or question..."
          className={inputClass(Boolean(errors.message))}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
