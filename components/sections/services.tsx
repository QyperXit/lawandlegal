import { Section } from "@/components/ui/section";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Services() {
  return (
    <Section
      fullWidth
      className="flex flex-col lg:flex-row w-full min-h-[600px] p-0 animate-in"
      delay={900}
    >
      {/* Left: Visual/Abstract */}
      <div className="lg:w-1/2 bg-[#f0f4f8] relative overflow-hidden min-h-[400px]">
        {/* Abstract 3D-like visuals */}
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 relative z-10 opacity-10 mix-blend-multiply grayscale">
            <Image
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/688b4ed2-0a20-4d21-8680-e661bedf8646_320w.png"
              alt="Abstract Graphic"
              fill
              className="object-contain"
            />
          </div>
          <div className="absolute inset-0 z-0">
             <Image 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/abbe90fd-9c3a-4dae-acd5-6a3d77c640af_3840w.jpg"
                alt="Background Texture"
                fill
                className="object-cover opacity-20 mix-blend-overlay filter hue-rotate-180 brightness-125"
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-white via-transparent to-[#0051e9]/10 z-20" />
        </div>
        <div className="absolute bottom-12 left-12 max-w-md z-30">
          <h2 className="font-serif text-4xl text-[#051c2c] mb-4">
            Areas of Expertise
          </h2>
          <p className="text-gray-600 font-light text-sm">
            From complex business agreements to personal disputes. We have the
            specialist competence required.
          </p>
        </div>
      </div>

      {/* Right: Content List */}
      <div className="lg:w-1/2 bg-white p-12 lg:p-24 flex flex-col justify-center">
        <span className="text-[#0051e9] font-semibold text-xs tracking-widest uppercase mb-8">
          What we do
        </span>

        <div className="space-y-8">
          {/* Item 1 */}
          <div className="group cursor-pointer border-b border-gray-100 pb-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif text-2xl text-[#051c2c] group-hover:text-[#0051e9] transition-colors">
                Disputes & Litigation
              </h3>
              <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-[#0051e9] transition-colors" />
            </div>
            <p className="text-sm text-gray-500 font-light max-w-md">
              Proceedings in and out of court, mediation, and negotiation
              strategies.
            </p>
          </div>

          {/* Item 2 */}
          <div className="group cursor-pointer border-b border-gray-100 pb-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif text-2xl text-[#051c2c] group-hover:text-[#0051e9] transition-colors">
                Mergers & Acquisitions
              </h3>
              <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-[#0051e9] transition-colors" />
            </div>
            <p className="text-sm text-gray-500 font-light max-w-md">
              Strategic advisory for buying and selling companies and assets.
            </p>
          </div>

          {/* Item 3 */}
          <div className="group cursor-pointer border-b border-gray-100 pb-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif text-2xl text-[#051c2c] group-hover:text-[#0051e9] transition-colors">
                Contract Law
              </h3>
              <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-[#0051e9] transition-colors" />
            </div>
            <p className="text-sm text-gray-500 font-light max-w-md">
              Drafting, reviewing, and negotiating commercial agreements.
            </p>
          </div>
        </div>

        <Link
          href="#"
          className="inline-block mt-12 text-[#0051e9] font-medium text-sm hover:underline underline-offset-4"
        >
          View all practice areas
        </Link>
      </div>
    </Section>
  );
}
