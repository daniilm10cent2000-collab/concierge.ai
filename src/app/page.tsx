"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    title: "Вовлекать",
    description: "Мгновенно отвечайте на вопросы посетителей с помощью ИИ, обученного на вашем контенте. Удерживайте потенциальных клиентов на сайте дольше.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    title: "Конвертировать",
    description: "Превращайте вопросы в конверсии. Наш ИИ понимает контекст и направляет посетителей к правильному решению.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: "Понимать",
    description: "Узнайте, о чём спрашивают ваши покупатели. Получайте инсайты о типичных вопросах и болях.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Масштабировать",
    description: "Обрабатывайте тысячи диалогов одновременно, сохраняя голос бренда и качество.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const teams = [
  {
    title: "Маркетинг",
    description: "Генерируйте больше квалифицированных лидов с помощью ИИ",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  },
  {
    title: "Продажи",
    description: "Сокращайте цикл продаж с мгновенным обучением по продукту",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Продукт",
    description: "Понимайте потребности пользователей и улучшайтесь быстрее",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Поддержка",
    description: "Снижайте количество обращений с помощью самообслуживания",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const clientLogos = [
  "Startup Co", "GrowthLabs", "ScaleUp Inc", "TechVentures", 
  "Innovation Labs", "DigitalFirst", "Startup Co", "GrowthLabs"
];

function useScrollAnimation() {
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

    document.querySelectorAll(".scroll-animate").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

export default function HomePage() {
  useScrollAnimation();

  return (
    <>
      {/* Hero Section */}
      <section className="pt-40 pb-24 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f4f0ef] rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Ответы на базе ИИ
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6 max-w-4xl mx-auto">
            Персонализированная ИИ-система ответов для вашего <em className="not-italic">B2B SaaS</em> сайта
          </h1>
          
          <p className="text-xl md:text-2xl text-[#766f76] max-w-2xl mx-auto mb-12 leading-relaxed">
            Ваши покупатели задают вопросы на вашем сайте. tgraf отвечает на них — в стиле вашего бренда, на основе вашего контента.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:tgraf@gmail.com"
              className="group px-8 py-4 bg-[#2e2a26] text-white text-base font-semibold rounded-full flex items-center gap-2 hover:bg-[#17120e] transition-all hover:-translate-y-1"
            >
              Записаться на демо
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#features"
              className="px-8 py-4 border border-[#e8e2df] text-base font-semibold rounded-full hover:bg-[#f4f0ef] transition-colors"
            >
              Узнать больше
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof Ticker */}
      <section className="py-16 bg-[#2e2a26] overflow-hidden">
        <p className="text-center text-sm font-medium text-white/50 uppercase tracking-widest mb-8">
          Доверие B2B SaaS команд по всему миру
        </p>
        <div className="relative">
          <div className="flex gap-20 animate-ticker">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <span key={i} className="text-3xl font-bold text-white/20 whitespace-nowrap">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 scroll-animate">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#766f76] mb-4">
              Возможности
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Всё необходимое для увеличения конверсии
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-12 bg-white rounded-3xl border border-[#e8e2df] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 scroll-animate"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-[#f4f0ef] rounded-2xl flex items-center justify-center mb-6 text-[#2e2a26]">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[#766f76] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flywheel Section */}
      <section className="py-32 bg-[#f4f0ef]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="scroll-animate">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Маховик ИИ-помощника tgraf
              </h2>
              <p className="text-lg text-[#766f76] leading-relaxed">
                tgraf создаёт непрерывный цикл вовлечения. По мере взаимодействия покупателей наш ИИ учится и совершенствуется, предоставляя всё более точные и полезные ответы.
              </p>
            </div>
            <div className="flex justify-center scroll-animate">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#e8e2df]" />
                {["Вовлекать", "Конвертировать", "Понимать", "Масштабировать"].map((item, i) => (
                  <div
                    key={i}
                    className="absolute w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-lg flex items-center justify-center text-sm font-bold text-center p-2"
                    style={{
                      top: i === 0 ? "-24px" : i === 1 ? "auto" : i === 2 ? "auto" : "-24px",
                      right: i === 1 ? "-24px" : i === 3 ? "-24px" : "auto",
                      bottom: i === 2 ? "-24px" : "auto",
                      left: i === 0 ? "-24px" : i === 3 ? "auto" : "-24px",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Создано для современных B2B команд
            </h2>
            <p className="text-xl text-[#766f76]">
              tgraf помогает каждой команде создавать исключительный опыт для покупателей
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-[#e8e2df] hover:-translate-y-1 hover:shadow-lg transition-all scroll-animate"
              >
                <div className="w-16 h-16 bg-[#f4f0ef] rounded-full flex items-center justify-center mx-auto mb-5 text-[#2e2a26]">
                  {team.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{team.title}</h3>
                <p className="text-sm text-[#766f76]">{team.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-3xl mx-auto px-6 text-center scroll-animate">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Готовы трансформировать опыт покупателей?
          </h2>
          <p className="text-xl text-[#766f76] mb-10">
            Присоединяйтесь к ведущим B2B SaaS компаниям, которые используют tgraf для вовлечения и конверсии покупателей.
          </p>
          <a
            href="mailto:tgraf@gmail.com"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#2e2a26] text-white text-base font-semibold rounded-full hover:bg-[#17120e] transition-all hover:-translate-y-1"
          >
            Записаться на демо
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
