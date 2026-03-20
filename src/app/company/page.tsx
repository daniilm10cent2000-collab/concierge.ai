import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./company.css";

export const metadata: Metadata = {
  title: "Компания — tgraf",
  description: "Кто мы. Наша миссия. Наша команда. Всё о tgraf.",
};

export default function CompanyPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-20">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#2e2a26] mb-8">
              Кто мы
            </h1>
            
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-[#766f76] uppercase tracking-wider mb-6">О нас</h2>
              <p className="text-xl md:text-2xl text-[#2e2a26] leading-relaxed mb-8">
                Мы — команда инженеров, которая последнее десятилетие строила AI infrastructure и B2B SaaS продукты, которые масштабируются.
              </p>
              <p className="text-xl text-[#766f76] leading-relaxed mb-8">
                По пути мы заметили огромную неэффективность: B2B покупатели приходят к брендам с детальными техническими вопросами. Бренды отвечают generic страницами и lead forms.
              </p>
              <p className="text-xl text-[#766f76] leading-relaxed">
                Мы построили tgraf, чтобы закрыть этот gap. Наш answer engine использует реальные взаимодействия на вашем сайте, чтобы направлять AI-driven ответы, гарантируя, что покупатели получат нужные ответы, без гаданий.
              </p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl font-bold text-[#766f76] uppercase tracking-wider mb-8">Наша миссия</h2>
            
            <div className="p-8 md:p-12 bg-[#f4f0ef] rounded-3xl mb-12">
              <p className="text-2xl md:text-3xl font-bold text-[#2e2a26] leading-relaxed">
                Наша миссия — помочь B2B брендам побеждать в эпоху AI.
              </p>
            </div>
            
            <div className="prose prose-lg max-w-none text-[#766f76] space-y-6">
              <p>
                Наше путешествие началось с простого наблюдения: LLMs навсегда изменили то, как люди (а следовательно и покупатели) получают информацию.
              </p>
              <p>
                В эпоху LLMs и AI overviews большинство B2B брендов всё ещё предоставляют покупателям website experience из 2015 года. Сегодняшние покупатели не имеют терпения копаться в бесконечном лабиринте product pages, white papers и blog posts — они идут в ChatGPT или на сайт конкурента.
              </p>
              <p>
                Мы поняли, что так быть не должно. Так что мы начали задавать вопросы. Из этого и родился tgraf.
              </p>
              <p>
                tgraf — это B2B answer engine, который привносит LLM-quality разговоры на ваш сайт. Превращайте вопросы покупателей в ясность, инсайты и конверсию — в реальном времени, на каждом этапе пути.
              </p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl font-bold text-[#766f76] uppercase tracking-wider mb-8">Почему tgraf?</h2>
            <p className="text-xl text-[#766f76] mb-8">
              Это не просто название, но и ценности, которые оно воплощает: insider knowledge. White glove service. Персонализированное внимание к деталям.
            </p>
            <p className="text-xl text-[#2e2a26] mb-12">
              Такой опыт, какой вы получили бы в пятизвёздочном отеле. Мы верим, что каждый B2B бренд должен иметь своего собственного консьержа. Так что мы его построили.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Отвечает мгновенно, в контексте",
                "Конвертирует без трения",
                "Учится непрерывно",
                "Улучшается с каждой interaction",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-[#e8e2df]">
                  <svg className="w-6 h-6 text-[#2e2a26] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-[#2e2a26]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl font-bold text-[#766f76] uppercase tracking-wider mb-8">Во что мы верим</h2>
            
            <ul className="space-y-6">
              {[
                "Лучшие разговоры = лучшие конверсии = лучший рост",
                "Ваши лучшие intent signals — это вопросы покупателей",
                "GTM команды заслуживают инсайтов, а не просто dashboards или heatmaps",
                "Messaging должен адаптироваться в реальном времени",
                "Самые быстрые команды учатся с каждой interaction",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-3 h-3 bg-[#2e2a26] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-xl text-[#2e2a26]">{item}</span>
                </li>
              ))}
            </ul>
            
            <p className="mt-8 text-lg text-[#766f76]">
              Узнайте больше о философии tgraf и прочитайте наш Манифест для полной истории.
            </p>
            <a href="/manifesto" className="inline-flex items-center gap-2 text-lg font-semibold text-[#2e2a26] mt-4 hover:underline">
              Наш Манифест
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl font-bold text-[#766f76] uppercase tracking-wider mb-8">Команда</h2>
            
            <p className="text-xl text-[#766f76] mb-12">
              Познакомьтесь с командой за технологией:
            </p>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                "Роман Петров",
                "Алексей Сидоров",
                "Дмитрий Козлов",
                "Анна Волкова",
                "Михаил Новиков",
                "Елена Кузнецова",
                "Сергей Смирнов",
                "Ольга Лебедева",
              ].map((name, i) => (
                <div key={i} className="p-6 bg-white rounded-2xl border border-[#e8e2df] text-center">
                  <div className="w-16 h-16 bg-[#f4f0ef] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#2e2a26]">{name.charAt(0)}</span>
                  </div>
                  <p className="font-semibold text-[#2e2a26]">{name}</p>
                  <p className="text-sm text-[#766f76] mt-1">Команда</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20 p-12 bg-[#2e2a26] rounded-3xl text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Превратите ваш сайт в engine конверсии и интеллекта
            </h2>
            <p className="text-xl text-white/60 mb-8">
              Дайте каждому посетителю персонализированный, white-glove опыт для эпохи LLM. 
              Отвечайте на вопросы, захватывайте intent и драйвите конверсии в реальном времени.
            </p>
            <a
              href="mailto:tgraf@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#2e2a26] text-lg font-semibold rounded-full hover:bg-[#f4f0ef] transition-all"
            >
              Записаться на демо
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
