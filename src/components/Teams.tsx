"use client";

import { useEffect, useRef, useState } from "react";

const teams = [
  {
    title: "Marketing",
    subtitle: "Маркетинг",
    description: "Генерируйте больше квалифицированных лидов с помощью ИИ",
    points: ["Выявляйте покупателей на раннем этапе", "Понимайте болевые точки", "Улучшайте конверсию"],
  },
  {
    title: "Sales",
    subtitle: "Продажи",
    description: "Сокращайте цикл продаж с мгновенным обучением по продукту",
    points: ["Умные CTA в диалоге", "Маршрутизация к нужному представителю", "Инсайты о закрывающих вопросах"],
  },
  {
    title: "Product",
    subtitle: "Продукт",
    description: "Понимайте потребности пользователей и улучшайтесь быстрее",
    points: ["Данные о реальных вопросах", "Понимание болевых точек", "Улучшение на основе инсайтов"],
  },
  {
    title: "Support",
    subtitle: "Поддержка",
    description: "Снижайте количество обращений с помощью самообслуживания",
    points: ["Мгновенные ответы 24/7", "Снижение нагрузки на команду", "Повышение удовлетворённости"],
  },
];

export default function Teams() {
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
      className="py-32 bg-[#fffbf8]"
      data-framer-name="Teams"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div
          className={`scroll-animate opacity-0 translate-y-8 text-center mb-16 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : ""
          }`}
        >
          <h2 className="text-[36px] md:text-[48px] lg:text-[72px] font-bold tracking-tight text-[#2e2a26] mb-4">
            Создано для современных
            <br />
            Go-to-Market команд
          </h2>
          <p className="text-[18px] md:text-[20px] text-[#766f76] max-w-[720px] mx-auto">
            Мы созданы для людей, которые отвечают за рост. Покупатели хотят ответов быстро.
          </p>
        </div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teams.map((team, index) => (
            <div
              key={team.title}
              className={`scroll-animate opacity-0 translate-y-8 text-center p-8 bg-white rounded-3xl border border-[#e8e2df] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${
                mounted ? "opacity-100 translate-y-0" : ""
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-framer-name={`Team Card ${index + 1}`}
            >
              <div className="w-16 h-16 bg-[#f4f0ef] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-[28px] font-bold text-[#2e2a26]">
                  {team.title.charAt(0)}
                </span>
              </div>

              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-[24px] font-bold text-[#2e2a26]">
                  {team.title}
                </span>
                <span className="text-[#766f76]">—</span>
                <span className="text-[14px] font-medium text-[#766f76]">
                  {team.subtitle}
                </span>
              </div>

              <p className="text-[#766f76] mb-6">{team.description}</p>

              <ul className="space-y-2 text-left">
                {team.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[14px] text-[#2e2a26]/70"
                  >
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
