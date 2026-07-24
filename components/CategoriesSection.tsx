import Link from "next/link";
import { categories } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function CategoriesSection() {
  return (
    <section className="section-y bg-cream-100/60">
      <div className="container-px container">
        <SectionHeading
          eyebrow="Categories"
          title="Built for every kind of Indian business"
          description="From your neighbourhood cafe to your family doctor — we've got a home for every business."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/directory?category=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-7 text-center transition-all hover:-translate-y-1 hover:border-clay-200 hover:shadow-lift"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-600 transition-colors group-hover:bg-forest-500 group-hover:text-white">
                <cat.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-ink-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
