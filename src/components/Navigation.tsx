"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fffbf8]/90 backdrop-blur-xl border-b border-[#2e2a26]/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-[72px]">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[#2e2a26]">
            tgraf
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="/#features" className="text-sm font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors">
              Product
            </Link>
            <Link href="/manifesto" className="text-sm font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors">
              Manifesto
            </Link>
            <Link href="/company" className="text-sm font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors">
              Company
            </Link>
            <Link
              href="mailto:tgraf@gmail.com"
              className="px-6 py-2.5 bg-[#2e2a26] text-white text-sm font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-0.5"
            >
              Book a Demo
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Меню"
          >
            <svg className="w-6 h-6 text-[#2e2a26]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-[#2e2a26]/5">
            <div className="flex flex-col gap-4">
              <Link
                href="/#features"
                className="text-base font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Product
              </Link>
              <Link
                href="/manifesto"
                className="text-base font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Manifesto
              </Link>
              <Link
                href="/company"
                className="text-base font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Company
              </Link>
              <Link
                href="mailto:tgraf@gmail.com"
                className="mt-2 px-6 py-3 bg-[#2e2a26] text-white text-sm font-semibold rounded-full text-center"
                onClick={() => setIsOpen(false)}
              >
                Book a Demo
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
