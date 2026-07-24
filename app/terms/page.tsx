import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "RedoApix terms and conditions.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="section-y">
      <div className="container-px container">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-medium text-ink-900">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-ink-400">Last updated: [DATE]</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-600">
            <p>
              These Terms &amp; Conditions are a placeholder and should be reviewed by a qualified
              legal professional before launch. They should govern use of the RedoApix platform by
              both businesses listed in the directory and visitors browsing it.
            </p>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">1. Acceptance of Terms</h2>
              <p className="mt-2">By accessing or using the RedoApix website, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using our platform.

RedoApix reserves the right to modify these Terms & Conditions at any time without prior notice. Continued use of the platform after changes are posted constitutes your acceptance of the revised terms.</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">2. Business Listings</h2>
              <p className="mt-2">RedoApix provides digital business profiles for local businesses across India. Business owners are solely responsible for ensuring that all information submitted—including business name, contact details, addresses, pricing, operating hours, services, offers, and images—is accurate, complete, and up to date.

RedoApix does not guarantee the accuracy or authenticity of information provided by listed businesses. Users are encouraged to verify details directly with the respective business before making any purchases or bookings.

RedoApix reserves the right to edit, suspend, or remove any listing that contains misleading information, violates applicable laws, or breaches these Terms & Conditions.</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">3. Leads &amp; Data Sharing</h2>
              <p className="mt-2">When you access a business profile through a RedoApix QR Code or business page, you may be asked to provide your name and mobile number before viewing certain content.

By submitting this information, you expressly consent to RedoApix collecting and securely storing your information and sharing it with the relevant business owner for the purpose of responding to your enquiry, providing customer support, sharing requested information, or contacting you regarding their products or services.

RedoApix does not sell your personal information to unrelated third parties. Your information will only be shared with the business you intended to contact and trusted service providers necessary to operate the platform.

By using our platform, you acknowledge and consent to this collection and sharing of information.</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">4. Limitation of Liability</h2>
              <p className="mt-2">RedoApix acts solely as a technology platform that enables businesses to showcase their services and connect with potential customers.

RedoApix is not responsible for the quality, pricing, availability, legality, safety, or performance of any products or services offered by businesses listed on the platform.

Any transactions, bookings, purchases, or agreements entered into between users and listed businesses are solely between those parties.

To the fullest extent permitted by applicable law, RedoApix shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from the use of the platform or reliance on any information contained within business listings.</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">5. Governing Law</h2>
              <p className="mt-2">These Terms & Conditions shall be governed by and interpreted in accordance with the laws of the Republic of India.

Any disputes arising out of or relating to the use of the RedoApix platform shall be subject to the exclusive jurisdiction of the competent courts of Modinagar, Ghaziabad, India.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
