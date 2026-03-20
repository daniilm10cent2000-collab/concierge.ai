"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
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

    const elements = containerRef.current?.querySelectorAll(".scroll-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-framer-name="Hero"
    >
      <div className="absolute inset-0 bg-[#fffbf8] -z-10" />

      <div className="max-w-[1440px] mx-auto px-8 md:px-16 py-32 text-center">
        {/* Badge */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 mb-8 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#f4f0ef] rounded-full text-[14px] font-medium text-[#766f76]">
            Ответы на вопросы. Привлечение бизнеса.
          </span>
        </div>

        {/* Main Title */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
          data-framer-name="Title"
        >
          <h1
            className="text-[48px] md:text-[72px] lg:text-[96px] xl:text-[120px] font-bold tracking-tight leading-[0.95] mb-8"
            style={{ fontFamily: "'FK Grotesk', sans-serif" }}
          >
            <span className="block" data-content="hero-title">
              ИИ-помощник
            </span>
            <span className="block text-[#766f76]">для покупателей</span>
            <span className="block">вашего бренда</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 max-w-[720px] mx-auto mb-12 transition-all duration-700 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
          data-framer-name="Subtitle"
        >
          <p className="text-[20px] md:text-[24px] text-[#766f76] leading-relaxed">
            tgraf — это персонализированная ИИ-система ответов, созданная для вашего B2B SaaS бренда. 
            Ваши покупатели могут задать любой вопрос на вашем сайте и получить конкретный ответ, 
            обученный на вашем стиле общения.
          </p>
        </div>

        {/* CTA Button */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          <a
            href="mailto:tgraf@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2e2a26] text-white text-[16px] font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            Записаться на демо
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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

        {/* Feature Pills */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-[800px] mx-auto transition-all duration-700 delay-400 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          {[
            { title: "Engage", subtitle: "Вовлекать" },
            { title: "Convert", subtitle: "Конвертировать" },
            { title: "Understand", subtitle: "Понимать" },
            { title: "Amplify", subtitle: "Масштабировать" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-[24px] md:text-[32px] font-bold text-[#2e2a26]">
                {item.title}
              </div>
              <div className="text-[14px] text-[#766f76] mt-1">{item.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-[#766f76]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
