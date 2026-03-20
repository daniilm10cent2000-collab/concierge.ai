import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Компания — tgraf",
  description: "Кто мы. Наша миссия. Наша команда. Всё о tgraf.",
};

export default function CompanyPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-[960px] mx-auto px-8 md:px-16">
          {/* Hero */}
          <div className="mb-20">
            <h1 className="text-[48px] md:text-[72px] font-bold tracking-tight text-[#2e2a26] mb-8">
              Кто мы
            </h1>

            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-6">
              О нас
            </h2>
            <p className="text-[18px] md:text-[20px] text-[#2e2a26] leading-relaxed mb-8">
              Мы — команда инженеров, которая последнее десятилетие строила AI infrastructure и B2B SaaS продукты, которые масштабируются.
            </p>
            <p className="text-[18px] text-[#766f76] leading-relaxed mb-8">
              По пути мы заметили огромную неэффективность: B2B покупатели приходят к брендам с детальными техническими вопросами. Бренды отвечают generic страницами и lead forms.
            </p>
            <p className="text-[18px] text-[#766f76] leading-relaxed">
              Мы построили tgraf, чтобы закрыть этот gap. Наш answer engine использует реальные взаимодействия на вашем сайте, чтобы направлять AI-driven ответы.
            </p>
          </div>

          {/* Mission */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              Наша миссия
            </h2>

            <div className="p-8 md:p-12 bg-[#f4f0ef] rounded-3xl mb-12">
              <p className="text-[24px] md:text-[28px] font-bold text-[#2e2a26] leading-relaxed">
                Наша миссия — помочь B2B брендам побеждать в эпоху AI.
              </p>
            </div>

            <div className="space-y-6 text-[16px] text-[#766f76] leading-relaxed">
              <p>
                Наше путешествие началось с простого наблюдения: LLMs навсегда изменили то, как люди (а следовательно и покупатели) получают информацию.
              </p>
              <p>
                В эпоху LLMs и AI overviews большинство B2B брендов всё ещё предоставляют покупателям website experience из 2015 года. Сегодняшние покупатели не имеют терпения копаться в бесконечном лабиринте product pages — они идут в ChatGPT или на сайт конкурента.
              </p>
              <p>
                Мы поняли, что так быть не должно. Так что мы начали задавать вопросы. Из этого и родился tgraf.
              </p>
              <p>
                tgraf — это B2B answer engine, который привносит LLM-quality разговоры на ваш сайт. Превращайте вопросы покупателей в ясность, инсайты и конверсию — в реальном времени.
              </p>
            </div>
          </div>

          {/* Why tgraf */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              Почему tgraf?
            </h2>
            <p className="text-[18px] text-[#766f76] mb-8">
              Это не просто название, но и ценности, которые оно воплощает: insider knowledge. White glove service. Персонализированное внимание к деталям.
            </p>
            <p className="text-[18px] text-[#2e2a26] mb-12">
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
                  <span className="text-[16px] text-[#2e2a26]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Beliefs */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              Во что мы верим
            </h2>

            <ul className="space-y-6">
              {[
                "Лучшие разговоры = лучшие конверсии = лучший рост",
                "Ваши лучшие intent signals — это вопросы покупателей",
                "GTM команды заслуживают инсайтов, а не просто dashboards",
                "Messaging должен адаптироваться в реальном времени",
                "Самые быстрые команды учатся с каждой interaction",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-3 h-3 bg-[#2e2a26] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[18px] text-[#2e2a26]">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[16px] text-[#766f76]">
              Узнайте больше о философии tgraf и прочитайте наш Манифест.
            </p>
          </div>

          {/* CTA */}
          <div className="mb-20 p-12 bg-[#2e2a26] rounded-3xl text-white text-center">
            <h2 className="text-[28px] md:text-[36px] font-bold mb-6">
              Превратите ваш сайт в engine конверсии и интеллекта
            </h2>
            <p className="text-[18px] text-white/60 mb-8">
              Дайте каждому посетителю персонализированный, white-glove опыт для эпохи LLM.
            </p>
            <a
              href="mailto:tgraf@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#2e2a26] text-[16px] font-semibold rounded-full hover:bg-[#f4f0ef] transition-all"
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
