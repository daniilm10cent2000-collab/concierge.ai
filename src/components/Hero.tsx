"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" ref={containerRef}>
      <div className="absolute inset-0 bg-[#fffbf8] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="scroll-animate opacity-0 translate-y-8 mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#f4f0ef] rounded-full text-sm font-medium text-[#766f76]">
            Ответы на вопросы. Привлечение бизнеса.
          </span>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8" style={{ transitionDelay: "100ms" }}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-[120px] font-bold tracking-tight leading-[0.95] mb-8">
            <span className="block">ИИ-помощник</span>
            <span className="block text-[#766f76]">для покупателей</span>
            <span className="block">вашего бренда</span>
          </h1>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 max-w-2xl mx-auto mb-12" style={{ transitionDelay: "200ms" }}>
          <p className="text-xl md:text-2xl text-[#766f76] leading-relaxed">
            tgraf — это персонализированная ИИ-система ответов, созданная для вашего B2B SaaS бренда. 
            Ваши покупатели могут задать любой вопрос на вашем сайте и получить конкретный ответ, 
            обученный на вашем стиле общения и основанный на вашем контенте.
          </p>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ transitionDelay: "300ms" }}>
          <a
            href="mailto:tgraf@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2e2a26] text-white text-lg font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            Записаться на демо
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto" style={{ transitionDelay: "400ms" }}>
          {[
            { title: "Engage", subtitle: "Вовлекать" },
            { title: "Convert", subtitle: "Конвертировать" },
            { title: "Understand", subtitle: "Понимать" },
            { title: "Amplify", subtitle: "Масштабировать" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-[#2e2a26]">{item.title}</div>
              <div className="text-sm text-[#766f76] mt-1">{item.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-[#766f76]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
