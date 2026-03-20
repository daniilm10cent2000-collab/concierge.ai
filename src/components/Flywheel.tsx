"use client";

import { useEffect, useRef } from "react";

export default function Flywheel() {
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

  const items = [
    { title: "Engage", subtitle: "Вовлекать", description: "Лучшее вовлечение приводит к большему числу конверсий" },
    { title: "Convert", subtitle: "Конвертировать", description: "Больше конверсий помогает понять ваших покупателей" },
    { title: "Understand", subtitle: "Понимать", description: "Лучшее понимание помогает масштабировать ваш контент" },
    { title: "Amplify", subtitle: "Масштабировать", description: "Масштабированный контент привлекает больше трафика" },
  ];

  return (
    <section ref={sectionRef} className="py-32 bg-[#2e2a26]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-animate opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Маховик tgraf
          </h2>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto">
            Сделайте ваш GTM motion самоподдерживающимся, превращая лучшие разговоры в масштабируемый рост.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-12 md:space-y-0">
            {items.map((item, index) => (
              <div
                key={item.title}
                className={`scroll-animate opacity-0 translate-y-8 md:grid md:grid-cols-2 md:gap-12 md:items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`${index % 2 === 1 ? "md:text-right" : ""} mb-4 md:mb-0`}>
                  <div className="flex items-center gap-3 md:justify-end">
                    <span className="text-sm font-medium text-white/40">{item.subtitle}</span>
                    <span className="text-2xl md:text-3xl font-bold text-white">{item.title}</span>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center justify-center">
                  <div className="w-4 h-4 bg-[#fffbf8] rounded-full relative z-10">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                  </div>
                </div>
                
                <div className={`${index % 2 === 1 ? "md:text-left" : ""}`}>
                  <p className="text-white/60">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center scroll-animate opacity-0 translate-y-8" style={{ transitionDelay: "600ms" }}>
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/5 rounded-full">
            {["Engage", "Convert", "Understand", "Amplify"].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white/40 rounded-full" />
                <span className="text-white/60 text-sm">{item}</span>
                {i < 3 && <span className="text-white/20 mx-2">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
