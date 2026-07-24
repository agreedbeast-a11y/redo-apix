import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { businesses } from "@/lib/data";
import LeadCaptureGate from "@/components/LeadCaptureGate";
import BusinessPageContent from "@/components/BusinessPageContent";

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

function getBusiness(slug: string) {
  return businesses.find((b) => b.slug === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const business = getBusiness(params.slug);
  if (!business) return { title: "Business Not Found" };

  return {
    title: `${business.name} — ${business.category} in ${business.city}`,
    description: business.shortDescription,
    alternates: { canonical: `/business/${business.slug}` },
    openGraph: {
      title: `${business.name} — ${business.category} in ${business.city}`,
      description: business.shortDescription,
      images: [{ url: business.coverImage }],
      type: "website",
    },
  };
}

export default function BusinessPage({ params }: { params: { slug: string } }) {
  const business = getBusiness(params.slug);
  if (!business) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    image: business.coverImage,
    description: business.shortDescription,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressCountry: "IN",
    },
    aggregateRating: business.reviewCount
      ? {
          "@type": "AggregateRating",
          ratingValue: business.rating,
          reviewCount: business.reviewCount,
        }
      : undefined,
    url: `https://www.redoapix.com/business/${business.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LeadCaptureGate businessSlug={business.slug} businessName={business.name}>
        <BusinessPageContent business={business} />
      </LeadCaptureGate>
    </>
  );
}
