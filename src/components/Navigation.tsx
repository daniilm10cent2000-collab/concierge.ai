"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fffbf8]/95 backdrop-blur-xl border-b border-[#2e2a26]/5"
          : "bg-transparent"
      }`}
      data-framer-name="Navigation"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="flex items-center justify-between h-[72px]">
          <Link
            href="/"
            className="text-[24px] font-bold tracking-tight text-[#2e2a26]"
            data-framer-name="Logo"
          >
            tgraf
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            <Link
              href="/#features"
              className="text-[14px] font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors"
            >
              Product
            </Link>
            <Link
              href="/manifesto"
              className="text-[14px] font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors"
            >
              Manifesto
            </Link>
            <Link
              href="/company"
              className="text-[14px] font-medium text-[#766f76] hover:text-[#2e2a26] transition-colors"
            >
              Company
            </Link>
            <Link
              href="mailto:tgraf@gmail.com"
              className="px-6 py-2.5 bg-[#2e2a26] text-white text-[14px] font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-0.5"
            >
              Book a Demo
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Меню"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="#2e2a26"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-[#2e2a26]/5 bg-[#fffbf8]">
            <div className="flex flex-col gap-4">
              <Link
                href="/#features"
                className="text-[16px] font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Product
              </Link>
              <Link
                href="/manifesto"
                className="text-[16px] font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Manifesto
              </Link>
              <Link
                href="/company"
                className="text-[16px] font-medium text-[#766f76]"
                onClick={() => setIsOpen(false)}
              >
                Company
              </Link>
              <Link
                href="mailto:tgraf@gmail.com"
                className="mt-2 px-6 py-3 bg-[#2e2a26] text-white text-[14px] font-semibold rounded-full text-center"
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
