import { Globe2, QrCode, MessageCircle, BarChart3, Camera, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: Globe2,
    title: "Your Own Mini-Website",
    description: "A dedicated, beautifully designed page that feels like your business's own website.",
  },
  {
    icon: QrCode,
    title: "Shareable QR Code",
    description: "Print it on your counter, menu or visiting card and turn walk-ins into leads.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Call Ready",
    description: "Customers reach you instantly with one tap — no forms, no friction.",
  },
  {
    icon: BarChart3,
    title: "Lead Generation Built-In",
    description: "Every QR scan captures a name and number, so no interested customer slips away.",
  },
  {
    icon: Camera,
    title: "Showcase Your Work",
    description: "Galleries, offers, services and products — all presented beautifully.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Trustworthy",
    description: "A verified badge and genuine reviews build instant customer confidence.",
  },
];

export default function Features() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-px container">
        <SectionHeading
          eyebrow="Why Businesses Choose Us"
          title="Everything you need to be found online"
          description="No websites to build, no apps to learn. Just a beautiful presence that works as hard as you do."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-ink-100 bg-white p-7 transition-all hover:-translate-y-1 hover:border-clay-200 hover:shadow-lift"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-clay-50 text-clay-500 transition-colors group-hover:bg-clay-400 group-hover:text-white">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-ink-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
