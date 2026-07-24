import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import WhyRedoApix from "@/components/WhyRedoApix";
import Stats from "@/components/Stats";
import CategoriesSection from "@/components/CategoriesSection";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "RedoApix — Digital Presence for Indian Businesses",
  description:
    "A premium mini-website, QR-code lead capture, and social media growth for Indian small businesses — all in one place.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <WhyRedoApix />
      <Stats />
      <CategoriesSection />
      <Testimonials />
      <FAQSection />
      <CTASection />
    </>
  );
}
