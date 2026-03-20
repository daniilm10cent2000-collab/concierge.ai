"use client";

import { useEffect, useRef, useState } from "react";

interface FeatureDetailProps {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  points: string[];
  reverse?: boolean;
  bgLight?: boolean;
}

export default function FeatureDetail({
  id,
  title,
  subtitle,
  tagline,
  description,
  points,
  reverse = false,
  bgLight = true,
}: FeatureDetailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-24 md:py-32 ${bgLight ? "bg-white" : "bg-[#f4f0ef]"}`}
      data-framer-name={`Feature: ${title}`}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            reverse ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* Text Content */}
          <div
            className={`scroll-animate opacity-0 translate-y-8 ${
              reverse ? "lg:order-2" : ""
            } ${mounted ? "opacity-100 translate-y-0" : ""}`}
            style={{ transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[14px] font-medium text-[#766f76] uppercase tracking-wider">
                {subtitle}
              </span>
              <span className="text-[#766f76]">—</span>
              <span className="text-[24px] md:text-[32px] font-bold text-[#2e2a26]">
                {title}
              </span>
            </div>

            <h2 className="text-[28px] md:text-[36px] lg:text-[48px] font-bold tracking-tight text-[#2e2a26] mb-6">
              {tagline}
            </h2>

            <p className="text-[16px] md:text-[18px] text-[#766f76] leading-relaxed mb-8">
              {description}
            </p>

            <ul className="space-y-4">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-[#2e2a26] flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-[#2e2a26]">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div
            className={`scroll-animate opacity-0 translate-y-8 ${
              reverse ? "lg:order-1" : ""
            } ${mounted ? "opacity-100 translate-y-0" : ""}`}
            style={{ transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 150ms" }}
          >
            <div className="relative aspect-[4/3] bg-[#f4f0ef] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-[28px] md:text-[36px] font-bold text-[#2e2a26]">
                      {title}
                    </span>
                  </div>
                  <p className="text-[16px] md:text-[18px] font-medium text-[#766f76]">
                    {subtitle}
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-20 h-20 md:w-32 md:h-32 border-2 border-dashed border-[#e8e2df] rounded-full" />
              <div className="absolute bottom-4 left-4 w-12 h-12 md:w-20 md:h-20 bg-[#2e2a26]/5 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
