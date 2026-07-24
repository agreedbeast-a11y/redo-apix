import type { Metadata } from "next";
import MeetingForm from "@/components/MeetingForm";

export const metadata: Metadata = {
  title: "Book a Meeting",
  description: "Book a free meeting with the RedoApix team and get your business online in days.",
  alternates: { canonical: "/book-a-meeting" },
};

export default function BookMeetingPage() {
  return (
    <section className="section-y">
      <div className="container-px container">
        <div className="mx-auto max-w-lg text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-500">
            Book a Meeting
          </span>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
            Let's talk about your business
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Fill in your details and our team will reach out to schedule a free 15-minute call.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <MeetingForm />
          <p className="mt-4 text-center text-xs text-ink-400">
            Prefer to pick a slot yourself? This form is ready to be swapped for a live Calendly
            embed — see the comment inside <code>MeetingForm.tsx</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
