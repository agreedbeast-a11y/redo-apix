import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-px container">
        <SectionHeading
          eyebrow="Loved by business owners"
          title="Real stories from real businesses"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft"
            >
              <Quote className="h-6 w-6 text-clay-300" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">"{t.quote}"</p>
              <div className="mt-6 border-t border-ink-100 pt-4">
                <p className="text-sm font-medium text-ink-900">{t.name}</p>
                <p className="text-xs text-ink-400">{t.business}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
