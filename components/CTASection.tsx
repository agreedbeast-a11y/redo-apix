import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-px container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-clay-500 via-clay-400 to-forest-500 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(255,255,255,0.18),transparent_70%)]"
          />
          <h2 className="relative mx-auto max-w-xl text-balance font-display text-3xl font-medium tracking-tight text-cream-50 sm:text-4xl">
            Ready to bring your business online?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-balance text-sm text-cream-50/90 sm:text-base">
            Book a free 15-minute meeting with our team and get your business live within days.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/book-a-meeting"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-ink-900 px-7 py-3.5 text-[15px] font-medium text-cream-50 transition-transform hover:-translate-y-0.5"
            >
              Book a Free Meeting
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/directory"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-cream-50/50 px-7 py-3.5 text-[15px] font-medium text-cream-50 transition-colors hover:bg-cream-50/10"
            >
              Browse Directory
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
