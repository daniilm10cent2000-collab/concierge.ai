"use client";

import { useEffect, useRef, useState } from "react";

export default function Features() {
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

  const features = [
    {
      title: "Engage",
      subtitle: "Вовлекать",
      description: "Вашим покупателям нужны ответы на конкретные вопросы. Если они не найдут ответы — уйдут к конкуренту.",
      href: "#engage",
    },
    {
      title: "Convert",
      subtitle: "Конвертировать",
      description: "Отличный текст и дизайн не гарантируют конверсию. Concierge делает её естественным следующим шагом.",
      href: "#convert",
    },
    {
      title: "Understand",
      subtitle: "Понимать",
      description: "Получите прямые сигналы о намерениях от вашей аудитории. Без посредников.",
      href: "#understand",
    },
    {
      title: "Amplify",
      subtitle: "Масштабировать",
      description: "Ваш сайт сегодня, весь мир завтра. Появляйтесь там, где ищут покупатели.",
      href: "#amplify",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-[#fffbf8]"
      data-framer-name="Features"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Section Title */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 text-center mb-20 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          <h2
            className="text-[36px] md:text-[48px] lg:text-[72px] font-bold tracking-tight text-[#2e2a26]"
            data-content="section-title"
          >
            Каждый вопрос — это возможность
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <a
              key={feature.title}
              href={feature.href}
              className={`scroll-animate opacity-0 translate-y-8 bg-white rounded-[24px] p-8 border border-[#e8e2df] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
                mounted ? "opacity-100 translate-y-0" : ""
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-framer-name={`Feature Card ${index + 1}`}
            >
              <div className="w-16 h-16 bg-[#f4f0ef] rounded-2xl flex items-center justify-center mb-6">
                <span className="text-[28px] font-bold text-[#2e2a26]">
                  {feature.title.charAt(0)}
                </span>
              </div>
              <div className="text-[14px] font-medium text-[#766f76] mb-2">
                {feature.subtitle}
              </div>
              <h3 className="text-[24px] font-bold text-[#2e2a26] mb-4">
                {feature.title}
              </h3>
              <p className="text-[#766f76] leading-relaxed">
                {feature.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
