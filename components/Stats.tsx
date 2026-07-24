import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="bg-ink-900 py-16 sm:py-20">
      <div className="container-px container">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-medium text-cream-50 sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-xs text-ink-100/70 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
