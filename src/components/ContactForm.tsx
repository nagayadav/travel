"use client";

import { useState } from "react";
import { CheckCircle2, Lock, Send } from "lucide-react";

interface ContactErrors {
  name?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Ride Availability & Fare Enquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedRef, setSubmittedRef] = useState("");

  const validate = (): boolean => {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address or leave blank.";
    }
    if (!subject.trim()) {
      next.subject = "Please enter a subject.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter at least 10 characters describing your enquiry.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`DT-MSG-${code}`);
  };

  const handleReset = () => {
    setName("");
    setMobile("");
    setEmail("");
    setSubject("Ride Availability & Fare Enquiry");
    setMessage("");
    setErrors({});
    setSubmittedRef("");
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-800">
              Enquiry Reference: {submittedRef}
            </span>
            <h3 className="font-sans text-xl font-extrabold text-navy">
              Enquiry Prepared — Pending Owner Response
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you, <strong>{name}</strong>. Your enquiry on{" "}
              <strong>{subject}</strong> has been validated locally (this
              frontend build operates without a live backend). Once connected to
              the owner&apos;s dispatch channel, Dasari Travels will reply to{" "}
              <strong>{mobile}</strong> to confirm availability and final fare.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-light transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-sans text-2xl font-extrabold text-navy">
          Send an Enquiry
        </h2>
        <p className="text-sm text-slate-muted mt-1">
          Ask about route availability, group vehicles, or custom travel plans.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
              errors.name ? "border-red-500" : "border-slate-200"
            }`}
            required
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Mobile *
          </label>
          <input
            id="contact-mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="10-digit mobile number"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
              errors.mobile ? "border-red-500" : "border-slate-200"
            }`}
            required
          />
          {errors.mobile ? (
            <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
              errors.email ? "border-red-500" : "border-slate-200"
            }`}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
          >
            Subject *
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
              errors.subject ? "border-red-500" : "border-slate-200"
            }`}
          >
            <option value="Ride Availability & Fare Enquiry">
              Ride Availability &amp; Fare Enquiry
            </option>
            <option value="Airport Transfer Request">
              Airport Transfer Request
            </option>
            <option value="Family or Pilgrimage Tour">
              Family or Pilgrimage Tour
            </option>
            <option value="Corporate Travel Partnership">
              Corporate Travel Partnership
            </option>
            <option value="General Question">General Question</option>
          </select>
          {errors.subject ? (
            <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your pickup location, destination, travel dates, and passenger count..."
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-gold ${
            errors.message ? "border-red-500" : "border-slate-200"
          }`}
          required
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>

      {/* Privacy Notice */}
      <div className="flex items-start gap-2.5 rounded-xl bg-surface border border-slate-200/80 p-3.5 text-xs text-slate-600">
        <Lock className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Privacy Notice:</strong> Your name, mobile number, and trip
          details are used solely to respond to your ride enquiry and confirm
          availability. We do not sell or share your contact information.
        </p>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-7 py-3 text-sm font-bold text-navy shadow-md hover:bg-gold-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Submit Enquiry
      </button>
    </form>
  );
}
