"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, PartyPopper, Sparkles } from "lucide-react";
import { LeadRecord } from "@/lib/types";

/**
 * Stores a lead locally (localStorage) for now.
 * Backend-ready: swap `saveLeadLocally` for a Supabase insert, e.g.
 *   await supabase.from("leads").insert(lead)
 * The shape of `LeadRecord` already matches a typical Supabase `leads` table.
 */
function saveLeadLocally(lead: LeadRecord) {
  try {
    const existing = JSON.parse(localStorage.getItem("redoapix_leads") || "[]");
    existing.push(lead);
    localStorage.setItem("redoapix_leads", JSON.stringify(existing));
  } catch {
    // localStorage unavailable — fail silently in this demo build
  }
}

type Step = "gate" | "loading" | "welcome" | "done";

export default function LeadCaptureGate({
  businessSlug,
  businessName,
  children,
}: {
  businessSlug: string;
  businessName: string;
  children: React.ReactNode;
}) {
  const [step, setStep] = useState<Step>("gate");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  // Skip the gate if this visitor already unlocked this business page before.
  useEffect(() => {
    try {
      const unlocked = JSON.parse(localStorage.getItem("redoapix_unlocked") || "[]");
      if (unlocked.includes(businessSlug)) {
        setStep("done");
      }
    } catch {
      // ignore
    }
  }, [businessSlug]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const phoneDigits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phoneDigits.length !== 10) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setStep("loading");

    saveLeadLocally({
      businessSlug,
      name: name.trim(),
      phone: `+91 ${phoneDigits}`,
      submittedAt: new Date().toISOString(),
    });

    try {
      const unlocked = JSON.parse(localStorage.getItem("redoapix_unlocked") || "[]");
      localStorage.setItem("redoapix_unlocked", JSON.stringify([...unlocked, businessSlug]));
    } catch {
      // ignore
    }

    setTimeout(() => {
      setStep("welcome");
      setTimeout(() => setStep("done"), 2600);
    }, 1400);
  }

  if (step === "gate") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border border-ink-100 bg-white p-8 shadow-lift sm:p-10"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-50 text-clay-500">
            <Sparkles className="h-5 w-5" />
          </div>
          <h1 className="mt-5 text-center font-display text-2xl font-medium text-ink-900">
            {businessName}
          </h1>
          <p className="mt-2 text-center text-sm text-ink-500">
            Enter your details to view this business page.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-600">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maahi Srivastava"
                className="w-full rounded-xl border border-ink-100 bg-cream-50 px-4 py-3 text-sm outline-none focus:border-clay-300"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-600">Phone Number</label>
              <div className="flex items-center rounded-xl border border-ink-100 bg-cream-50 focus-within:border-clay-300">
                <span className="pl-4 pr-1 text-sm text-ink-400">+91</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  inputMode="numeric"
                  className="w-full bg-transparent py-3 pr-4 text-sm outline-none"
                />
              </div>
            </div>
            {error && <p className="text-xs text-clay-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-ink-900 py-3.5 text-sm font-medium text-cream-50 transition-colors hover:bg-clay-500"
            >
              View Business Page
            </button>
            <p className="text-center text-[11px] leading-relaxed text-ink-400">
              By continuing, you agree to share your details with {businessName} via RedoApix.
            </p>
          </form>
        </motion.div>
      </div>
    );
  }

  if (step === "loading") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-5">
        <Loader2 className="h-8 w-8 animate-spin text-clay-400" />
        <p className="text-sm text-ink-500">Preparing {businessName}'s page…</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {children}
      <AnimatePresence>
        {step === "welcome" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/40 px-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-lift"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-clay-50 text-clay-500">
                <PartyPopper className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-medium text-ink-900">
                Welcome to {businessName}
              </h2>
              <p className="mt-2 text-sm text-ink-500">We're glad you're here.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
