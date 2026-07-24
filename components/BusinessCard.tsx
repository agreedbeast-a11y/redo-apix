import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Business } from "@/lib/types";

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-clay-200 hover:shadow-lift"
    >
      <div className="relative h-44 w-full overflow-hidden bg-cream-200">
        <Image
          src={business.coverImage}
          alt={business.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {business.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-clay-500 px-3 py-1 text-[11px] font-medium text-cream-50">
            Featured
          </span>
        )}
        {/* Logo placeholder */}
        <div className="absolute -bottom-5 left-4 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-cream-100 text-xs font-semibold text-ink-700 shadow-soft">
          {business.name.charAt(0)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-7">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-medium text-ink-900">{business.name}</h3>
          {business.verified && <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />}
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-clay-500">
          {business.category}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">
          {business.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-ink-400">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {business.area}, {business.city}
          </span>
          <span className="flex items-center gap-1 font-medium text-ink-700">
            <Star className="h-3.5 w-3.5 fill-clay-400 text-clay-400" />
            {business.rating}
          </span>
        </div>

        <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-clay-600">
          Visit Page
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
