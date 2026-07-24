import Image from "next/image";
import {
  MapPin,
  Clock,
  Star,
  ShieldCheck,
  Instagram,
  Facebook,
  Globe,
  Mail,
  Tag,
} from "lucide-react";
import { Business } from "@/lib/types";
import BusinessContactBar from "./BusinessContactBar";

export default function BusinessPageContent({ business }: { business: Business }) {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;

  return (
    <div>
      {/* Cover */}
      <div className="relative h-56 w-full overflow-hidden bg-cream-200 sm:h-72 lg:h-80">
        <Image src={business.coverImage} alt={business.name} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-ink-900/0 to-ink-900/0" />
      </div>

      <div className="container-px container -mt-6 pb-20">
        {/* Header card */}
        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-lift sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              {/* Logo placeholder */}
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-clay-50 text-xl font-semibold text-clay-500 shadow-soft">
                {business.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl font-medium text-ink-900 sm:text-3xl">
                    {business.name}
                  </h1>
                  {business.verified && <ShieldCheck className="h-5 w-5 text-forest-500" />}
                </div>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-clay-500">
                  {business.category}
                  {business.subCategory ? ` · ${business.subCategory}` : ""}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-clay-400 text-clay-400" />
                    {business.rating} ({business.reviewCount} reviews)
                  </span>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-clay-600"
                  >
                    <MapPin className="h-4 w-4" />
                    {business.area}, {business.city}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {business.instagram && (
                <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-500 hover:border-clay-300 hover:text-clay-600">
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {business.facebook && (
                <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-500 hover:border-clay-300 hover:text-clay-600">
                  <Facebook className="h-4 w-4" />
                </a>
              )}
              {business.website && (
                <a href={business.website} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-500 hover:border-clay-300 hover:text-clay-600">
                  <Globe className="h-4 w-4" />
                </a>
              )}
              <a href={`mailto:${business.email}`} className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-500 hover:border-clay-300 hover:text-clay-600">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6">
            <BusinessContactBar business={business} />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-8 lg:col-span-2">
            {/* About */}
            <section className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-medium text-ink-900">About</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{business.about}</p>
            </section>

            {/* Offers */}
            {business.offers.length > 0 && (
              <section className="rounded-2xl border border-clay-200 bg-clay-50 p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-medium text-ink-900">
                  <Tag className="h-5 w-5 text-clay-500" />
                  Current Offers
                </h2>
                <div className="mt-4 space-y-3">
                  {business.offers.map((o) => (
                    <div key={o.id} className="rounded-xl bg-white p-4">
                      <p className="text-sm font-medium text-ink-900">{o.title}</p>
                      <p className="mt-1 text-xs text-ink-500">{o.description}</p>
                      {o.validTill && <p className="mt-1 text-[11px] text-clay-500">Valid till {o.validTill}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Gallery */}
            {business.gallery.length > 0 && (
              <section className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-medium text-ink-900">Gallery</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {business.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-cream-200">
                      <Image src={img} alt={`${business.name} gallery ${i + 1}`} fill sizes="200px" className="object-cover transition-transform hover:scale-105" />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Services */}
            {business.services.length > 0 && (
              <section className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-medium text-ink-900">Services</h2>
                <div className="mt-4 divide-y divide-ink-100">
                  {business.services.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-ink-800">{s.name}</p>
                        {s.description && <p className="text-xs text-ink-400">{s.description}</p>}
                      </div>
                      {s.price && <span className="text-sm font-medium text-clay-600">{s.price}</span>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Products */}
            {business.products.length > 0 && (
              <section className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-medium text-ink-900">Products</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {business.products.map((p) => (
                    <div key={p.id} className="flex items-center justify-between rounded-xl border border-ink-100 px-4 py-3">
                      <span className="text-sm text-ink-800">{p.name}</span>
                      {p.price && <span className="text-sm font-medium text-clay-600">{p.price}</span>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Reviews */}
            {business.reviews.length > 0 && (
              <section className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-medium text-ink-900">Reviews</h2>
                <div className="mt-4 space-y-5">
                  {business.reviews.map((r) => (
                    <div key={r.id} className="border-b border-ink-100 pb-5 last:border-b-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-ink-800">{r.name}</p>
                        <span className="flex items-center gap-1 text-xs text-ink-400">
                          <Star className="h-3.5 w-3.5 fill-clay-400 text-clay-400" />
                          {r.rating}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-ink-600">{r.comment}</p>
                      <p className="mt-1 text-[11px] text-ink-400">{r.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <section className="rounded-2xl border border-ink-100 bg-white p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-medium text-ink-900">
                <Clock className="h-4 w-4 text-clay-500" />
                Working Hours
              </h2>
              <div className="mt-3 space-y-2 text-sm">
                {business.workingHours.map((wh) => (
                  <div key={wh.day} className="flex items-center justify-between">
                    <span className="text-ink-500">{wh.day}</span>
                    <span className="font-medium text-ink-800">{wh.hours}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-ink-100 bg-white p-6">
              <h2 className="font-display text-lg font-medium text-ink-900">Location</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{business.address}</p>
              {/* Google Maps embed placeholder — replace src with a real embed URL */}
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-40 items-center justify-center rounded-xl border border-dashed border-ink-200 bg-cream-100 text-xs text-ink-400 hover:border-clay-300"
              >
                Google Maps Embed Placeholder — click for directions
              </a>
            </section>

            <section className="rounded-2xl border border-ink-100 bg-white p-6">
              <h2 className="font-display text-lg font-medium text-ink-900">Contact Details</h2>
              <div className="mt-3 space-y-2 text-sm text-ink-600">
                <p>{business.phone}</p>
                <p>{business.email}</p>
                {business.website && <p className="truncate">{business.website}</p>}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
