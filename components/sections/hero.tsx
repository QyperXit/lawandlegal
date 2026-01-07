import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <Section className="bg-[#051c2c] pb-20 pt-12">
      {/* Hero Headline Area */}
      <div className="mb-16 max-w-4xl relative z-10">
        <h1
          className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-normal leading-[1.05] tracking-tight text-white mb-6 animate-in"
          style={{ animationDelay: "100ms" }}
        >
          Legal certainty in a<br />
          <span className="text-[#4e8df5]">volatile world.</span>
        </h1>
        <p
          className="text-lg text-gray-300 font-light max-w-xl mb-8 leading-relaxed animate-in"
          style={{ animationDelay: "200ms" }}
        >
          With over 40 years of experience, we navigate complex legal landscapes
          to secure the future of your business.
        </p>
        <Link
          href="#contact"
          className="inline-flex items-center gap-2 group animate-in"
          style={{ animationDelay: "300ms" }}
        >
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#0051e9] group-hover:border-[#0051e9] transition-all duration-300">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-medium tracking-wide text-white">
            Book Consultation
          </span>
        </Link>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Featured Case (Large Portrait) */}
        <div
          className="lg:col-span-1 row-span-2 group cursor-pointer relative overflow-hidden h-[500px] lg:h-auto bg-gray-900 animate-in"
          style={{ animationDelay: "400ms" }}
        >
          <Image
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ff6c94fb-dd52-4770-a6cb-3510b4571bb2_1600w.jpg"
            alt="Business Law"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051c2c] via-transparent to-transparent opacity-90" />
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <span className="text-[10px] tracking-widest uppercase text-white/70 mb-2 block">
              CASE STUDY
            </span>
            <h3 className="font-serif text-2xl text-white leading-tight mb-2 group-hover:underline decoration-1 underline-offset-4">
              Corporate M&A in the modern era
            </h3>
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
              <ArrowRight className="w-3 h-3 text-black" />
            </div>
          </div>
        </div>

        {/* Card 2: Strategic Insight (Landscape) */}
        <div
          className="lg:col-span-2 bg-[#1a2f42] group cursor-pointer relative overflow-hidden h-[300px] animate-in"
          style={{ animationDelay: "500ms" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0051e9]/20 to-[#051c2c] z-10" />
          <Image
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/abbe90fd-9c3a-4dae-acd5-6a3d77c640af_3840w.jpg"
            alt="Strategic Insight"
            fill
            className="object-cover mix-blend-overlay opacity-60"
          />
          <div className="relative z-20 p-8 flex flex-col h-full justify-between">
            <div>
              <span className="text-[10px] tracking-widest uppercase text-[#4e8df5] mb-2 block">
                LEGAL ADVISORY
              </span>
              <h3 className="font-serif text-3xl text-white leading-tight max-w-md group-hover:underline decoration-1 underline-offset-4">
                Ten years of dispute resolution: Lessons in risk management.
              </h3>
            </div>
            <span className="text-sm flex items-center gap-2 font-medium text-white">
              Read Report <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Card 3: Subscribe Box */}
        <div
          className="lg:col-span-1 bg-[#1a2f42] p-8 flex flex-col justify-between border-t-4 border-[#0051e9] animate-in"
          style={{ animationDelay: "600ms" }}
        >
          <div>
            <h3 className="font-serif text-xl mb-4 text-white">
              Subscribe to Insights
            </h3>
            <p className="text-sm text-gray-400 font-light mb-6">
              Analysis on business and private law directly to your inbox.
            </p>
          </div>
          <form className="space-y-3">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-[#051c2c] border border-gray-600 rounded-sm px-4 py-3 text-sm text-white focus:border-[#0051e9] focus:outline-none transition-colors"
            />
            <Button
              variant="outline"
              className="w-full py-2 text-xs h-auto"
            >
              Subscribe
            </Button>
          </form>
        </div>

        {/* Card 4: Article (Smaller) */}
        <div
          className="lg:col-span-1 bg-white group cursor-pointer h-[320px] relative overflow-hidden animate-in"
          style={{ animationDelay: "700ms" }}
        >
          <div className="absolute inset-0 bg-[#0051e9] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-0" />
          <div className="p-8 h-full flex flex-col relative z-10">
            <span className="text-[10px] tracking-widest uppercase text-gray-500 group-hover:text-white/80 mb-3 block transition-colors">
              ARTICLE
            </span>
            <h3 className="font-serif text-2xl text-[#051c2c] group-hover:text-white leading-tight mb-4 transition-colors">
              Inheritance Law & Future Planning
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 font-light line-clamp-3 transition-colors">
              Securing the family&apos;s future isn&apos;t just about capital, it&apos;s
              about clear agreements.
            </p>
            <div className="mt-auto">
              <ArrowRight className="w-5 h-5 text-[#0051e9] group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Card 5: Quote/Visual */}
        <div
          className="lg:col-span-2 bg-[#0051e9] relative overflow-hidden p-8 lg:p-12 flex items-center animate-in"
          style={{ animationDelay: "800ms" }}
        >
          {/* Abstract Wave SVG background pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-30 mix-blend-multiply"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M0 50 Q 25 25 50 50 T 100 50 V 100 H 0 Z" fill="#000" />
            <path
              d="M0 60 Q 25 35 50 60 T 100 60 V 100 H 0 Z"
              fill="#000"
              opacity="0.5"
            />
          </svg>
          <div className="relative z-10">
            <h3 className="font-serif text-3xl lg:text-4xl leading-tight mb-4 text-white">
              &quot;Straightforward answers and clear advice are the cornerstones of
              our counsel.&quot;
            </h3>
            <p className="text-sm font-medium tracking-wide uppercase opacity-80 text-white">
              – Founder, Adekvat Legal
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
