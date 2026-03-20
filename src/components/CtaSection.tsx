"use client";

import { useEffect, useRef } from "react";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll(".scroll-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-[#f4f0ef]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center scroll-animate opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#2e2a26] mb-6">
            Ответы на вопросы.<br />Привлечение бизнеса.
          </h2>
          
          <p className="text-xl md:text-2xl text-[#766f76] max-w-3xl mx-auto mb-6">
            Каждый покупатель заслуживает настоящего вовлечения. Никаких тупиков. Никаких потерянных возможностей. 
            Concierge вовлекает, конвертирует и учится с каждой покупательской interaction.
          </p>
          
          <p className="text-lg text-[#766f76] mb-12">
            Готовы переосмыслить ваш сайт для эпохи LLM?
          </p>
          
          <a
            href="mailto:tgraf@gmail.com"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-[#2e2a26] text-white text-xl font-semibold rounded-full hover:bg-[#17112e] transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            Записаться на демо
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto scroll-animate opacity-0 translate-y-8" style={{ transitionDelay: "200ms" }}>
          {[
            { stat: "50+", label: "B2B SaaS компаний" },
            { stat: "1M+", label: "Ответов в месяц" },
            { stat: "99.9%", label: "Uptime" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#2e2a26] mb-2">{item.stat}</div>
              <div className="text-[#766f76]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
