import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Megaphone, PenTool, Palette, Globe2, QrCode, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "RedoApix helps Indian businesses grow online with social media marketing, branding, digital presence and QR-code business profiles.",
  alternates: { canonical: "/about" },
};

const services = [
  { icon: Megaphone, title: "Social Media Marketing", description: "Consistent, engaging content that builds your brand across Instagram, Facebook and more." },
  { icon: PenTool, title: "Content Creation", description: "Photography, reels and graphics tailored to your business and your customers." },
  { icon: Palette, title: "Branding", description: "Logos, colour palettes and a visual identity your customers will remember." },
  { icon: Globe2, title: "Business Portfolio Pages", description: "A premium mini-website inside the RedoApix directory, built for you." },
  { icon: QrCode, title: "QR Code Business Profiles", description: "A single scannable code that captures leads and shares everything about you." },
  { icon: TrendingUp, title: "Performance Marketing", description: "Targeted ad campaigns designed to bring real customers, not just clicks." },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-y">
        <div className="container-px container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-500">
              About RedoApix
            </span>
            <h1 className="mt-3 text-balance font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
              Helping Indian businesses grow their online presence
            </h1>
            <p className="mt-5 text-balance text-base leading-relaxed text-ink-500">
              RedoApix was built for one reason: small and medium businesses across India deserve
              the same quality of digital presence as the biggest brands — without the cost or
              complexity. We combine a beautiful business directory with hands-on social media
              marketing so you can focus on running your business while we help customers find it.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-cream-100/60">
        <div className="container-px container">
          <SectionHeading eyebrow="What We Do" title="Full-service digital growth for your business" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-ink-100 bg-white p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-600">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-medium text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px container">
          <div className="rounded-3xl border border-ink-100 bg-gradient-to-br from-clay-50 to-forest-50 p-10 text-center sm:p-14">
            <h2 className="font-display text-2xl font-medium text-ink-900 sm:text-3xl">
              Let's build your digital presence together
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-ink-500 sm:text-base">
              Book a free meeting and our team will walk you through exactly how RedoApix can help
              your business grow.
            </p>
            <Link
              href="/book-a-meeting"
              className="group mt-7 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-7 py-3.5 text-[15px] font-medium text-cream-50 transition-transform hover:-translate-y-0.5 hover:bg-clay-500"
            >
              Book a Meeting
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
