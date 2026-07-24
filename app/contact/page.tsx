import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the RedoApix team — phone, email, WhatsApp and office address.",
  alternates: { canonical: "/contact" },
};

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
];

export default function ContactPage() {
  return (
    <section className="section-y">
      <div className="container-px container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-500">
            Contact
          </span>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            We'd love to hear from you
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Reach out with any questions — our team typically replies within a few hours.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          <a href="tel:+911234567890" className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6 transition-colors hover:border-clay-200">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-50 text-clay-500">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-medium text-ink-900">Call Us</p>
              <p className="mt-1 text-sm text-ink-500">+91 [93684 17875]</p>
            </div>
          </a>

          <a href="mailto:redoapix@gmail.com" className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6 transition-colors hover:border-clay-200">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-50 text-clay-500">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-medium text-ink-900">Email Us</p>
              <p className="mt-1 text-sm text-ink-500">redoapix@gmail.com</p>
            </div>
          </a>

          <a href="https://wa.me/9368417875" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6 transition-colors hover:border-clay-200">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-50 text-clay-500">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-medium text-ink-900">WhatsApp</p>
              <p className="mt-1 text-sm text-ink-500">+91 [93684 17875]</p>
            </div>
          </a>

          <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-50 text-clay-500">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-medium text-ink-900">Office</p>
              <p className="mt-1 text-sm text-ink-500">
                [], [Modinagar, Ghazabad] — [201201], India
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-4xl">
          <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-cream-100 text-sm text-ink-400">
            Google Maps Embed Placeholder
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-100 text-ink-500 transition-colors hover:border-clay-300 hover:text-clay-600"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
