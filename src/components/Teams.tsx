"use client";

import { useEffect, useRef } from "react";

const teams = [
  {
    title: "Marketing",
    subtitle: "Маркетинг",
    description: "Генерируйте больше квалифицированных лидов с помощью ИИ",
    points: ["Выявляйте покупателей на раннем этапе", "Понимайте болевые точки", "Улучшайте конверсию"],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  },
  {
    title: "Sales",
    subtitle: "Продажи",
    description: "Сокращайте цикл продаж с мгновенным обучением по продукту",
    points: ["Умные CTA в диалоге", "Маршрутизация к нужному представителю", "Инсайты о закрывающих вопросах"],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Product",
    subtitle: "Продукт",
    description: "Понимайте потребности пользователей и улучшайтесь быстрее",
    points: ["Данные о реальных вопросах", "Понимание болевых точек", "Улучшение на основе инсайтов"],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Support",
    subtitle: "Поддержка",
    description: "Снижайте количество обращений с помощью самообслуживания",
    points: ["Мгновенные ответы 24/7", "Снижение нагрузки на команду", "Повышение удовлетворённости"],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

export default function Teams() {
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
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#2e2a26] mb-6">
            Создано для современных<br />Go-to-Market команд
          </h2>
          <p className="text-xl md:text-2xl text-[#766f76] max-w-3xl mx-auto">
            Мы созданы для людей, которые отвечают за рост. Покупатели хотят ответов быстро. 
            Дайте им ИИ-поисковик в стиле Perplexity, обученный на вашем бренде.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teams.map((team, index) => (
            <div
              key={team.title}
              className="scroll-animate opacity-0 translate-y-8 bg-white rounded-3xl p-8 border border-[#e8e2df] hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-[#f4f0ef] rounded-2xl flex items-center justify-center mb-6 text-[#2e2a26]">
                {team.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold text-[#2e2a26]">{team.title}</span>
                <span className="text-[#766f76]">—</span>
                <span className="text-sm font-medium text-[#766f76]">{team.subtitle}</span>
              </div>
              
              <p className="text-[#766f76] mb-6">{team.description}</p>
              
              <ul className="space-y-2">
                {team.points.map((point, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#2e2a26]/70">
                    <span className="w-1.5 h-1.5 bg-[#2e2a26]/30 rounded-full" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
