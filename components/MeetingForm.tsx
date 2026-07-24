"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { MeetingRequest } from "@/lib/types";

const businessTypes = [
  "Restaurant / Cafe",
  "Salon / Spa",
  "Gym / Fitness",
  "Doctor / Clinic",
  "Photographer",
  "Tutor / Coaching",
  "Bakery",
  "Clothing Store",
  "Real Estate",
  "Auto Workshop",
  "Other",
];

const initialState: MeetingRequest = {
  name: "",
  businessName: "",
  phone: "",
  email: "",
  businessType: businessTypes[0],
  preferredTime: "",
  message: "",
};

export default function MeetingForm() {
  const [form, setForm] = useState<MeetingRequest>(initialState);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof MeetingRequest>(key: K, value: MeetingRequest[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Replace with a real submission — e.g. POST to /api/meetings (Supabase)
    // or swap this entire form for a Calendly inline embed:
    //   <div className="calendly-inline-widget" data-url="https://calendly.com/your-link" style={{minWidth:'320px', height:'700px'}} />
    console.log("Meeting request:", form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-ink-100 bg-white p-10 text-center shadow-soft">
        <CheckCircle2 className="mx-auto h-10 w-10 text-forest-500" />
        <h3 className="mt-4 font-display text-xl font-medium text-ink-900">
          Thanks, {form.name.split(" ")[0] || "there"}!
        </h3>
        <p className="mt-2 text-sm text-ink-500">
          We've received your request and will reach out within 24 hours to confirm your meeting.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Your Name" required>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="input"
            placeholder="e.g. Priya Sharma"
          />
        </Field>
        <Field label="Business Name" required>
          <input
            required
            value={form.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            className="input"
            placeholder="e.g. The Clay Oven"
          />
        </Field>
        <Field label="Phone Number" required>
          <div className="flex items-center rounded-xl border border-ink-100 bg-cream-50 focus-within:border-clay-300">
            <span className="pl-4 pr-1 text-sm text-ink-400">+91</span>
            <input
              required
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="w-full bg-transparent py-3 pr-4 text-sm outline-none"
              placeholder="98765 43210"
              inputMode="numeric"
            />
          </div>
        </Field>
        <Field label="Email" required>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="input"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Business Type" required>
          <select
            value={form.businessType}
            onChange={(e) => update("businessType", e.target.value)}
            className="input"
          >
            {businessTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Time">
          <input
            type="datetime-local"
            value={form.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
            className="input"
          />
        </Field>
      </div>

      <Field label="Message">
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="input min-h-[110px] resize-none"
          placeholder="Tell us a bit about your business and what you're looking for..."
        />
      </Field>

      <button
        type="submit"
        className="w-full rounded-full bg-ink-900 py-3.5 text-sm font-medium text-cream-50 transition-colors hover:bg-clay-500 sm:w-auto sm:px-8"
      >
        Request Meeting
      </button>

      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #E7E4DF;
          background-color: #FDFBF7;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          outline: none;
        }
        .input:focus {
          border-color: #DDA26F;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-600">
        {label}
        {required && <span className="text-clay-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
