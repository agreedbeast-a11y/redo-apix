import { Check, X } from "lucide-react";
import SectionHeading from "./SectionHeading";

const rows = [
  { point: "Dedicated business page", redoapix: true, others: false },
  { point: "QR code lead capture", redoapix: true, others: false },
  { point: "WhatsApp & call integration", redoapix: true, others: false },
  { point: "Built specifically for India", redoapix: true, others: false },
  { point: "No coding or setup needed", redoapix: true, others: false },
  { point: "Human support team", redoapix: true, others: false },
];

export default function WhyRedoApix() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-px container">
        <SectionHeading
          eyebrow="Why RedoApix"
          title="More than just a listing"
          description="Generic directories get you a line of text. RedoApix gets you a full digital presence."
        />

        <div className="mx-auto mt-14 max-w-2xl overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft">
          <div className="grid grid-cols-3 border-b border-ink-100 bg-cream-100/60 text-sm font-medium text-ink-700">
            <div className="p-4">Feature</div>
            <div className="p-4 text-center text-clay-600">RedoApix</div>
            <div className="p-4 text-center">Other Directories</div>
          </div>
          {rows.map((row) => (
            <div key={row.point} className="grid grid-cols-3 border-b border-ink-100 text-sm last:border-b-0">
              <div className="p-4 text-ink-700">{row.point}</div>
              <div className="flex items-center justify-center p-4">
                <Check className="h-4 w-4 text-forest-500" />
              </div>
              <div className="flex items-center justify-center p-4">
                <X className="h-4 w-4 text-ink-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
