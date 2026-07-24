"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, ShieldCheck, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 h-[560px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(221,162,111,0.30),rgba(253,251,247,0)_70%)]"
      />
      <div className="container-px container relative pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-clay-200 bg-clay-50 px-4 py-1.5 text-xs font-medium text-clay-600">
            <Star className="h-3.5 w-3.5 fill-clay-400 text-clay-400" />
            Built for Indian small businesses
          </span>

          <h1 className="mt-6 text-balance font-display text-4xl font-medium leading-[1.12] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Your business deserves a
            <span className="text-clay-500"> beautiful home</span> online.
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-500 sm:text-lg">
            RedoApix gives every Indian business a premium mini-website, a shareable QR code,
            and a direct line to new customers — no coding, no hassle.
          </p>

          <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/book-a-meeting"
              className="group inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ink-900 px-7 py-3.5 text-[15px] font-medium text-cream-50 transition-transform hover:-translate-y-0.5 hover:bg-clay-500 sm:w-auto"
            >
              Get Listed Free
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/directory"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white/60 px-7 py-3.5 text-[15px] font-medium text-ink-800 transition-colors hover:border-clay-300 hover:text-clay-600 sm:w-auto"
            >
              <Search className="h-4 w-4" />
              Explore the Directory
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-ink-400">
            <ShieldCheck className="h-4 w-4 text-forest-500" />
            Trusted by 1,200+ businesses across 45+ Indian cities
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-14 max-w-4xl rounded-3xl border border-ink-100 bg-white/70 p-2.5 shadow-lift sm:mt-16"
        >
          <div className="rounded-[1.4rem] border border-ink-100 bg-gradient-to-br from-clay-50 via-cream-50 to-forest-50 p-6 sm:p-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-clay-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-forest-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              </div>
              <span className="text-xs text-ink-400">yourbusiness.redoapix.com</span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/80 p-5 shadow-soft">
                <p className="font-display text-lg text-ink-900">Business Page</p>
                <p className="mt-1 text-xs text-ink-400">Logo, photos, offers &amp; more</p>
              </div>
              <div className="rounded-2xl bg-white/80 p-5 shadow-soft">
                <p className="font-display text-lg text-ink-900">QR Lead Capture</p>
                <p className="mt-1 text-xs text-ink-400">Every scan becomes a lead</p>
              </div>
              <div className="rounded-2xl bg-white/80 p-5 shadow-soft">
                <p className="font-display text-lg text-ink-900">One-Tap Contact</p>
                <p className="mt-1 text-xs text-ink-400">Call, WhatsApp, directions</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
