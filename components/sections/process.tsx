import { Section } from "@/components/ui/section";
import Image from "next/image";

export function Process() {
  return (
    <Section
      className="bg-[#020f18] py-24 border-t border-white/5"
      delay={1000}
    >
      <div className="text-center mb-16">
        <span className="text-white/60 font-medium text-[10px] tracking-[0.2em] uppercase">
          Our Process
        </span>
        <h2 className="font-serif text-4xl lg:text-5xl text-white mt-4 mb-6">
          From Challenge to Solution
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="group">
          <div className="aspect-[4/3] overflow-hidden mb-6 relative w-full h-64 md:h-auto">
            <div className="absolute inset-0 bg-[#0051e9]/20 mix-blend-overlay z-10" />
            <Image
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop"
              alt="Analysis"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-[2px] bg-[#0051e9] mt-3" />
            <div>
              <h3 className="text-lg font-medium text-white mb-2 group-hover:text-[#0051e9] transition-colors">
                Analysis
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                We begin with a thorough review to identify the core of the legal
                issue.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="group">
          <div className="aspect-[4/3] overflow-hidden mb-6 relative w-full h-64 md:h-auto">
            <div className="absolute inset-0 bg-[#0051e9]/20 mix-blend-overlay z-10" />
            <Image
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop"
              alt="Strategy"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-[2px] bg-[#0051e9] mt-3" />
            <div>
              <h3 className="text-lg font-medium text-white mb-2 group-hover:text-[#0051e9] transition-colors">
                Strategy
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                We develop an action plan tailored to your objectives and legal
                conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="group">
          <div className="aspect-[4/3] overflow-hidden mb-6 relative w-full h-64 md:h-auto">
            <div className="absolute inset-0 bg-[#0051e9]/20 mix-blend-overlay z-10" />
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
              alt="Execution"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            />
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-[2px] bg-[#0051e9] mt-3" />
            <div>
              <h3 className="text-lg font-medium text-white mb-2 group-hover:text-[#0051e9] transition-colors">
                Execution
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                With precision, we drive the matter to completion, whether in
                court or at the negotiation table.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
