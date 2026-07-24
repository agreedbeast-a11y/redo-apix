"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { businesses, categories } from "@/lib/data";
import BusinessCard from "./BusinessCard";

export default function DirectoryClient({ initialCategory }: { initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory ?? null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return businesses.filter((b) => {
      const matchesQuery =
        query.trim() === "" ||
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.city.toLowerCase().includes(query.toLowerCase()) ||
        b.category.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !activeCategory || b.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search businesses, categories, cities..."
            className="w-full rounded-full border border-ink-100 bg-white py-3.5 pl-11 pr-4 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-400 focus:border-clay-300"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-100 bg-white px-5 py-3.5 text-sm font-medium text-ink-700 sm:w-auto"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="inline-flex items-center gap-1 rounded-full bg-ink-900 px-4 py-2 text-xs font-medium text-cream-50"
            >
              Clear
              <X className="h-3 w-3" />
            </button>
          )}
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                activeCategory === cat.name
                  ? "border-clay-400 bg-clay-400 text-white"
                  : "border-ink-100 bg-white text-ink-600 hover:border-clay-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm text-ink-400">
        {filtered.length} business{filtered.length !== 1 ? "es" : ""} found
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-2xl border border-dashed border-ink-200 py-16 text-center text-ink-400">
          No businesses match your search. Try a different keyword or filter.
        </div>
      )}
    </div>
  );
}
