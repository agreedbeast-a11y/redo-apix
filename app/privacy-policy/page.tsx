import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "RedoApix privacy policy.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-y">
      <div className="container-px container">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-medium text-ink-900">Privacy Policy</h1>
          <p className="mt-2 text-sm text-ink-400">Last updated: [DATE]</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-600">
            <p>
              This Privacy Policy is a placeholder and should be replaced with a policy reviewed by
              a qualified legal professional before launch. It should describe what data RedoApix
              ([Redo Apix], [Road/Street: VILLAGE BHANARIA Nearby Landmark: BADA SHIV MANDIR Locality/Sub Locality: MODINAGAR City/Town/Village: Bhanaira District: Ghaziabad State: Uttar Pradesh PIN Code: 201204]) collects, including names and phone
              numbers submitted via QR code lead forms and meeting requests, and how that data is
              used, stored and shared with the relevant business listed on the platform.
            </p>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">1. Information We Collect</h2>
              <p className="mt-2">[Describe the categories of personal data collected — name, phone number, email, etc.]</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">2. How We Use Information</h2>
              <p className="mt-2">[Describe how lead data is shared with businesses and how it powers the directory.]</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">3. Data Storage &amp; Security</h2>
              <p className="mt-2">[Describe storage practices, e.g. Supabase-hosted database, retention period, security measures.]</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">4. Your Rights</h2>
              <p className="mt-2">[Describe how users can request access, correction, or deletion of their data.]</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-medium text-ink-900">5. Contact Us</h2>
              <p className="mt-2">For privacy questions, contact: redoapix@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
