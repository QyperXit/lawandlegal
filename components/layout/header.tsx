"use client";

import { cn } from "@/lib/utils";
import { Building2, ChevronDown, FileText, HeartHandshake, Landmark, Menu, Scale, Search, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300 animate-in bg-[#051c2c]/95 backdrop-blur-sm border-b border-white/10"
      style={{ animationDelay: "0ms" }}
    >
      <div className="flex h-20 max-w-[1440px] mx-auto px-6 lg:px-12 items-center justify-between relative">
        {/* Logo */}
        <Link
          href="#"
          className="font-serif text-2xl font-normal tracking-tight text-white inline-flex flex-col leading-none z-50 relative"
        >
          Adekvat
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase mt-1 opacity-70">
            Legal & Partners
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 h-full">
          {/* Dropdown 1: Expertise */}
          <div className="relative h-full flex items-center group">
            <button className="flex items-center gap-1 text-[13px] font-medium text-white/90 group-hover:text-white transition-colors focus:outline-none py-6">
              Expertise
              <ChevronDown className="w-3 h-3 text-white/70 group-hover:text-white transition-colors group-hover:rotate-180 duration-200" />
            </button>

            {/* Dropdown Menu */}
            <div className="absolute top-full left-0 pt-2 w-64 invisible opacity-0 translate-y-2 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
              <div className="bg-white rounded-sm shadow-xl border-t-2 border-[#0051e9] overflow-hidden py-2">
                <Link
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#0051e9] transition-colors border-b border-gray-100"
                >
                  <span className="block font-medium">Corporate M&A</span>
                  <span className="text-xs text-gray-500 font-light mt-0.5">
                    Mergers, acquisitions & strategy
                  </span>
                </Link>
                <Link
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#0051e9] transition-colors border-b border-gray-100"
                >
                  <span className="block font-medium">Dispute Resolution</span>
                  <span className="text-xs text-gray-500 font-light mt-0.5">
                    Litigation & arbitration
                  </span>
                </Link>
                <Link
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#0051e9] transition-colors"
                >
                  <span className="block font-medium">Real Estate</span>
                  <span className="text-xs text-gray-500 font-light mt-0.5">
                    Commercial property law
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Dropdown 2: Practice Areas */}
          <div className="relative h-full flex items-center group">
            <button className="flex items-center gap-1 text-[13px] font-medium text-white/90 group-hover:text-white transition-colors focus:outline-none py-6">
              Practice Areas
              <ChevronDown className="w-3 h-3 text-white/70 group-hover:text-white transition-colors group-hover:rotate-180 duration-200" />
            </button>

            {/* Mega Menu Style Dropdown */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] pt-2 invisible opacity-0 translate-y-2 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
              <div className="bg-white rounded-sm shadow-xl border-t-2 border-[#0051e9] grid grid-cols-2 p-6 gap-6">
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-[#0051e9] font-bold mb-4 block">
                    Business Law
                  </span>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <Building2 className="w-3 h-3" /> Corporate Finance
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <Scale className="w-3 h-3" /> Competition Law
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <FileText className="w-3 h-3" /> Intellectual Property
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-[#0051e9] font-bold mb-4 block">
                    Private Client
                  </span>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <Users className="w-3 h-3" /> Family Office
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <HeartHandshake className="w-3 h-3" /> Succession Planning
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 hover:text-[#0051e9] transition-colors flex items-center gap-2"
                      >
                        <Landmark className="w-3 h-3" /> Tax Advisory
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="col-span-2 bg-gray-50 -m-6 mt-2 p-4 flex justify-between items-center border-t border-gray-100">
                  <span className="text-xs text-gray-500">
                    Need specific advice?
                  </span>
                  <Link
                    href="#contact"
                    className="text-xs font-semibold text-[#0051e9] hover:underline"
                  >
                    Contact our specialists →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="#"
            className="text-[13px] font-medium text-white/90 hover:text-white transition-colors"
          >
            Careers
          </Link>
          <Link
            href="#"
            className="text-[13px] font-medium text-white/90 hover:text-white transition-colors"
          >
            About Us
          </Link>
          <Link
            href="#"
            className="text-[13px] font-medium text-white/90 hover:text-white transition-colors"
          >
            Insights
          </Link>

          <div className="border-l border-white/20 pl-6 ml-2 h-5 flex items-center">
            <Search className="w-4 h-4 text-white cursor-pointer hover:text-[#0051e9] transition-colors" />
          </div>
          <Link
            href="#"
            className="text-xs font-semibold text-white/50 hover:text-white transition-colors ml-[-10px]"
          >
            EN
          </Link>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="lg:hidden text-white cursor-pointer" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </div>
      </div>
      
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
