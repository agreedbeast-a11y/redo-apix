"use client";

import { Phone, MessageCircle, CalendarCheck, Navigation, UserPlus, Share2 } from "lucide-react";
import { Business } from "@/lib/types";

export default function BusinessContactBar({ business }: { business: Business }) {
  const whatsappHref = `https://wa.me/${business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${business.name}, I found you on RedoApix and would like to know more.`
  )}`;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;

  function handleSaveContact() {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${business.name};;;`,
      `FN:${business.name}`,
      `TEL;TYPE=CELL:${business.phone}`,
      `EMAIL:${business.email}`,
      `ADR:;;${business.address};;;`,
      business.website ? `URL:${business.website}` : "",
      "END:VCARD",
    ]
      .filter(Boolean)
      .join("\n");
    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${business.name}.vcf`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleShare() {
    const shareData = {
      title: business.name,
      text: business.shortDescription,
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled — no action needed
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareData.url);
      alert("Link copied to clipboard!");
    }
  }

  const actions = [
    { label: "Call Now", icon: Phone, href: `tel:${business.phone.replace(/\s/g, "")}`, primary: true },
    { label: "WhatsApp", icon: MessageCircle, href: whatsappHref, primary: true },
    { label: "Book Now", icon: CalendarCheck, href: "/book-a-meeting", primary: false },
    { label: "Directions", icon: Navigation, href: mapsHref, primary: false },
  ];

  return (
    <div className="sticky bottom-0 z-40 border-t border-ink-100 bg-white/95 backdrop-blur-md sm:relative sm:rounded-2xl sm:border sm:shadow-soft">
      <div className="container-px container flex items-center gap-2 overflow-x-auto py-3 sm:justify-center sm:overflow-visible">
        {actions.map((a) => (
          <a
            key={a.label}
            href={a.href}
            target={a.href.startsWith("http") ? "_blank" : undefined}
            rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium transition-transform hover:-translate-y-0.5 sm:text-sm ${
              a.primary
                ? "bg-ink-900 text-cream-50 hover:bg-clay-500"
                : "border border-ink-100 text-ink-700 hover:border-clay-300"
            }`}
          >
            <a.icon className="h-4 w-4" />
            {a.label}
          </a>
        ))}
        <button
          onClick={handleSaveContact}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-100 px-4 py-2.5 text-xs font-medium text-ink-700 hover:border-clay-300 sm:text-sm"
        >
          <UserPlus className="h-4 w-4" />
          Save Contact
        </button>
        <button
          onClick={handleShare}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-100 px-4 py-2.5 text-xs font-medium text-ink-700 hover:border-clay-300 sm:text-sm"
        >
          <Share2 className="h-4 w-4" />
          Share
        </button>
      </div>
    </div>
  );
}
