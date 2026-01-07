import { Facebook, Linkedin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer
      className="bg-white pt-20 pb-12 px-6 lg:px-12 text-[#051c2c] border-t border-gray-100 animate-in"
      style={{ animationDelay: "1200ms" }}
      id="contact"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Logo Column */}
        <div className="lg:col-span-1">
          <Link
            href="#"
            className="font-serif text-2xl tracking-tight inline-flex flex-col leading-none mb-8"
          >
            Adekvat
            <span className="font-sans text-[10px] tracking-[0.2em] uppercase mt-1 opacity-70">
              Legal & Partners
            </span>
          </Link>
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Reg. no: 556000-0000</p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#051c2c] text-white flex items-center justify-center hover:bg-[#0051e9] transition-colors cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#051c2c] text-white flex items-center justify-center hover:bg-[#0051e9] transition-colors cursor-pointer">
                <Facebook className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="font-semibold text-sm mb-6">The Firm</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-light">
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Who we are
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Sustainability
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Press & Media
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="font-semibold text-sm mb-6">Services</h4>
          <ul className="space-y-3 text-sm text-gray-500 font-light">
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Legal Advisory
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Dispute Resolution
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Consultancy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#0051e9] transition-colors">
                Family Law
              </Link>
            </li>
          </ul>
        </div>

        {/* Subscribe Column */}
        <div>
          <h4 className="font-semibold text-sm mb-6">Contact Us</h4>
          <p className="text-sm text-gray-500 font-light mb-2">
            +44 20 7123 4567
          </p>
          <p className="text-sm text-gray-500 font-light mb-6">
            <a href="mailto:info@adekvat.co.uk" className="hover:underline">
              info@adekvat.co.uk
            </a>
          </p>

          <h4 className="font-semibold text-sm mb-3">Newsletter</h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="bg-gray-50 border border-gray-200 px-3 py-2 text-sm w-full focus:outline-none focus:border-[#0051e9]"
            />
            <button className="bg-[#0051e9] text-white px-4 py-2 hover:bg-[#051c2c] transition-colors">
              OK
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-light">
        <p>© 2025 Adekvat Legal AB. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-[#051c2c]">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[#051c2c]">
            Cookies
          </Link>
          <Link href="#" className="hover:text-[#051c2c]">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
