import { Section } from "@/components/ui/section";
import Link from "next/link";

export function CTA() {
  return (
    <Section
      className="bg-[#0051e9] text-white py-20 text-center"
      delay={1100}
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl mb-6">
          Ready for the next step?
        </h2>
        <p className="text-white/80 text-lg font-light mb-10">
          We offer a 1-hour free consultation for new clients.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="px-8 py-4 bg-white text-[#0051e9] font-semibold text-sm uppercase tracking-widest hover:bg-[#051c2c] hover:text-white transition-colors rounded-sm"
          >
            Book Now
          </Link>
          <Link
            href="#"
            className="px-8 py-4 bg-transparent border border-white text-white font-semibold text-sm uppercase tracking-widest hover:bg-white hover:text-[#0051e9] transition-colors rounded-sm"
          >
            See Pricing
          </Link>
        </div>
      </div>
    </Section>
  );
}
