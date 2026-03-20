"use client";

import { useEffect, useRef, useState } from "react";

export default function Flywheel() {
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

  const items = [
    {
      title: "Engage",
      subtitle: "Вовлекать",
      description: "Лучшее вовлечение приводит к большему числу конверсий",
    },
    {
      title: "Convert",
      subtitle: "Конвертировать",
      description: "Больше конверсий помогает понять ваших покупателей",
    },
    {
      title: "Understand",
      subtitle: "Понимать",
      description: "Лучшее понимание помогает масштабировать ваш контент",
    },
    {
      title: "Amplify",
      subtitle: "Масштабировать",
      description: "Масштабированный контент привлекает больше трафика",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-[#2e2a26]"
      data-framer-name="Flywheel"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Title */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 text-center mb-20 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          <h2 className="text-[36px] md:text-[48px] lg:text-[72px] font-bold tracking-tight text-white mb-6">
            Маховик tgraf
          </h2>
          <p className="text-[18px] md:text-[20px] text-white/60 max-w-[720px] mx-auto">
            Сделайте ваш GTM motion самоподдерживающимся, превращая лучшие
            разговоры в масштабируемый рост.
          </p>
        </div>

        {/* Flywheel Steps */}
        <div className="relative max-w-[960px] mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {items.map((item, index) => (
              <div
                key={item.title}
                className={`scroll-animate opacity-0 translate-y-8 md:grid md:grid-cols-2 md:gap-12 md:items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                } ${mounted ? "opacity-100 translate-y-0" : ""}`}
                style={{
                  transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 150}ms`,
                }}
              >
                <div className={`${index % 2 === 1 ? "md:text-right" : ""} mb-4 md:mb-0`}>
                  <div className="flex items-center gap-3 md:justify-end">
                    <span className="text-[14px] font-medium text-white/40">
                      {item.subtitle}
                    </span>
                    <span className="text-[24px] md:text-[32px] font-bold text-white">
                      {item.title}
                    </span>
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

        {/* Bottom Pills */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 mt-20 text-center transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/5 rounded-full">
            {["Engage", "Convert", "Understand", "Amplify"].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white/40 rounded-full" />
                <span className="text-white/60 text-[14px]">{item}</span>
                {i < 3 && <span className="text-white/20 mx-2">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
