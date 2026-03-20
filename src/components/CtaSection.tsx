"use client";

import { useEffect, useRef, useState } from "react";

export default function CtaSection() {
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
      ref={sectionRef}
      className="py-32 bg-[#f4f0ef]"
      data-framer-name="CTA"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div
          className={`scroll-animate opacity-0 translate-y-8 text-center transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          {/* Main Heading */}
          <h2 className="text-[36px] md:text-[48px] lg:text-[72px] font-bold tracking-tight text-[#2e2a26] mb-6">
            Ответы на вопросы.
            <br />
            Привлечение бизнеса.
          </h2>

          {/* Subtitle */}
          <p className="text-[18px] md:text-[20px] text-[#766f76] max-w-[720px] mx-auto mb-6">
            Каждый покупатель заслуживает настоящего вовлечения. Никаких тупиков.
            Никаких потерянных возможностей. tgraf вовлекает, конвертирует и учится
            с каждой покупательской interaction.
          </p>

          <p className="text-[16px] text-[#766f76] mb-12">
            Готовы переосмыслить ваш сайт для эпохи LLM?
          </p>

          {/* CTA Button */}
          <a
            href="mailto:tgraf@gmail.com"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-[#2e2a26] text-white text-[18px] font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            Записаться на демо
            <svg
              className="w-6 h-6 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>

        {/* Stats */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 mt-20 grid md:grid-cols-3 gap-8 max-w-[720px] mx-auto transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          {[
            { stat: "50+", label: "B2B SaaS компаний" },
            { stat: "1M+", label: "Ответов в месяц" },
            { stat: "99.9%", label: "Uptime" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-[36px] md:text-[48px] font-bold text-[#2e2a26] mb-2">
                {item.stat}
              </div>
              <div className="text-[#766f76]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
