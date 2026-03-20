"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    title: "Engage",
    subtitle: "Вовлекать",
    description: "Вашим покупателям нужны ответы на конкретные вопросы. Если они не найдут ответы — уйдут к конкуренту.",
    href: "#engage",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
  {
    title: "Convert",
    subtitle: "Конвертировать",
    description: "Отличный текст и дизайн не гарантируют конверсию. Concierge делает её естественным следующим шагом.",
    href: "#convert",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: "Understand",
    subtitle: "Понимать",
    description: "Получите прямые сигналы о намерениях от вашей аудитории. Без посредников и догадок.",
    href: "#understand",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Amplify",
    subtitle: "Масштабировать",
    description: "Ваш сайт сегодня, весь мир завтра. Появляйтесь там, где ищут покупатели.",
    href: "#amplify",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Features() {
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
    <section ref={sectionRef} className="py-32 bg-[#fffbf8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-animate opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#2e2a26]">
            Каждый вопрос — это возможность
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <a
              key={feature.title}
              href={feature.href}
              className="group scroll-animate opacity-0 translate-y-8 bg-white rounded-3xl p-8 border border-[#e8e2df] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-[#f4f0ef] rounded-2xl flex items-center justify-center mb-6 text-[#2e2a26] group-hover:bg-[#2e2a26] group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <div className="text-sm font-medium text-[#766f76] mb-2">{feature.subtitle}</div>
              <h3 className="text-2xl font-bold text-[#2e2a26] mb-4">{feature.title}</h3>
              <p className="text-[#766f76] leading-relaxed">{feature.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
