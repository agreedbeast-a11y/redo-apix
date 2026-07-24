import type { Metadata } from "next";
import DirectoryClient from "@/components/DirectoryClient";

export const metadata: Metadata = {
  title: "Business Directory",
  description:
    "Search and discover trusted Indian businesses — restaurants, salons, gyms, doctors and more — all in one directory.",
  alternates: { canonical: "/directory" },
};

export default function DirectoryPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  return (
    <section className="section-y">
      <div className="container-px container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-500">
            Directory
          </span>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            Discover trusted businesses near you
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Search by name, category or city to find the right business for your needs.
          </p>
        </div>

        <div className="mt-12">
          <DirectoryClient initialCategory={searchParams.category} />
        </div>
      </div>
    </section>
  );
}
