"use client";

import { cn } from "@/lib/utils";
import { ChevronRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[100] bg-[#051c2c] transition-transform duration-300 transform lg:hidden",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="flex h-20 items-center justify-between px-6 border-b border-white/10">
        <span className="font-serif text-2xl text-white">Menu</span>
        <button onClick={onClose} className="text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="p-6 flex flex-col h-[calc(100vh-80px)] overflow-y-auto">
        <nav className="space-y-6 mb-8">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[#0051e9] uppercase tracking-widest">
              Expertise
            </h3>
            <Link
              href="#"
              className="block text-xl font-serif text-white hover:text-[#0051e9] transition-colors"
            >
              Corporate M&A
            </Link>
            <Link
              href="#"
              className="block text-xl font-serif text-white hover:text-[#0051e9] transition-colors"
            >
              Dispute Resolution
            </Link>
            <Link
              href="#"
              className="block text-xl font-serif text-white hover:text-[#0051e9] transition-colors"
            >
              Real Estate
            </Link>
          </div>

          <div className="border-t border-white/10 pt-6 space-y-4">
            <Link
              href="#"
              className="flex items-center justify-between text-white hover:text-[#0051e9] transition-colors"
            >
              <span className="text-lg">Careers</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between text-white hover:text-[#0051e9] transition-colors"
            >
              <span className="text-lg">About Us</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between text-white hover:text-[#0051e9] transition-colors"
            >
              <span className="text-lg">Insights</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </nav>

        <div className="mt-auto space-y-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-[#0051e9]"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          </div>
          <Link
            href="#contact"
            onClick={onClose}
            className="block w-full text-center bg-[#0051e9] text-white py-4 font-semibold uppercase tracking-widest text-sm hover:bg-white hover:text-[#051c2c] transition-colors rounded-sm"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
