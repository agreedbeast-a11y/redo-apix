import SectionHeading from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Tell Us About Your Business",
    description: "Share your details, photos and services in a quick 15-minute call with our team.",
  },
  {
    number: "02",
    title: "We Design Your Page",
    description: "Our team builds your premium mini-website and generates your unique QR code.",
  },
  {
    number: "03",
    title: "Go Live & Start Growing",
    description: "Share your page and QR code — customers can find, contact and visit you instantly.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-y bg-cream-100/60">
      <div className="container-px container">
        <SectionHeading
          eyebrow="How It Works"
          title="From sign-up to live in three simple steps"
        />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              <span className="font-display text-5xl font-medium text-clay-200">{step.number}</span>
              <h3 className="mt-4 font-display text-xl font-medium text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-gradient-to-r from-clay-200 to-transparent md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
