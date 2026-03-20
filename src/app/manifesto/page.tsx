import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Манифест — tgraf",
  description: "Ваш сайт — это брошюра. Покупатели хотят разговора. Введите ваш сайт в эпоху LLM.",
};

export default function ManifestoPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-32 pb-20">
        <div className="max-w-[960px] mx-auto px-8 md:px-16">
          {/* Hero */}
          <div className="mb-20">
            <h1 className="text-[48px] md:text-[72px] font-bold tracking-tight text-[#2e2a26] mb-8">
              Манифест
            </h1>

            <div className="text-[24px] md:text-[32px] font-bold text-[#2e2a26] mb-6">
              Ваш сайт — это брошюра.
            </div>
            <div className="text-[24px] md:text-[32px] font-bold text-[#766f76] mb-12">
              Покупатели хотят разговора.
            </div>
          </div>

          {/* Intro */}
          <div className="mb-20 p-8 md:p-12 bg-[#f4f0ef] rounded-3xl">
            <p className="text-[18px] md:text-[20px] text-[#2e2a26] leading-relaxed">
              Введите ваш сайт в эпоху LLM. Перестаньте ждать, пока покупатели найдут нужный контент.
              Начните настоящие разговоры.
            </p>
          </div>

          {/* Problem */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              Проблема
            </h2>

            <div className="text-[28px] md:text-[36px] font-bold text-[#2e2a26] mb-8">
              Большинство сайтов выглядят нормально.
            </div>

            <ul className="space-y-4 text-[16px] text-[#766f76] mb-12">
              <li>Чистый дизайн.</li>
              <li>Хороший текст.</li>
              <li>CTA в правильных местах.</li>
            </ul>

            <div className="text-[28px] md:text-[36px] font-bold text-[#2e2a26] mb-8">
              И всё равно — покупатели уходят.
            </div>
          </div>

          {/* Reasons */}
          <div className="mb-20 grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-2xl border border-[#e8e2df]">
              <span className="text-red-500 text-[24px] mr-4">✗</span>
              <span className="text-[18px] text-[#2e2a26]">Не потому что ваш текст плохой</span>
            </div>
            <div className="p-8 bg-white rounded-2xl border border-[#e8e2df]">
              <span className="text-red-500 text-[24px] mr-4">✗</span>
              <span className="text-[18px] text-[#2e2a26]">Не потому что ваш продукт слабый</span>
            </div>
          </div>

          {/* Main Point */}
          <div className="mb-20 text-center">
            <div className="text-[28px] md:text-[36px] font-bold text-[#2e2a26] mb-8">
              А потому что их вопрос остался без ответа.
            </div>
            <p className="text-[18px] text-[#766f76] max-w-[720px] mx-auto leading-relaxed">
              Они пришли заинтересованными. У них были конкретные вопросы.
              И ваш сайт промолчал.
            </p>
          </div>

          {/* Quote */}
          <div className="mb-20 p-8 md:p-12 bg-[#2e2a26] rounded-3xl text-white">
            <p className="text-[18px] md:text-[20px] leading-relaxed">
              Этот момент — когда покупатель задаёт вопрос и слышит silence —
              самый дорогой момент в вашей воронке. И самый исправимый.
            </p>
          </div>

          {/* Solution */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              Решение
            </h2>

            <div className="text-[36px] md:text-[48px] font-bold text-[#2e2a26] mb-12">
              Отвечайте на вопросы покупателей с помощью ИИ
            </div>

            <div className="bg-white p-8 md:p-12 rounded-3xl border border-[#e8e2df] mb-8">
              <p className="text-[18px] text-[#766f76] leading-relaxed mb-6">
                Представьте, что вы заселились в отель, голодные. Брошюра в вашем номере указывает вам на сетевой ресторан через весь город. Не вдохновляет. Не помогает. Затем вы разговариваете с консьержем...
              </p>
              <p className="text-[18px] text-[#2e2a26] italic mb-6">
                «Есть уютное кафе прямо за углом — счастливый час начинается через десять минут.»
              </p>
              <p className="text-[18px] text-[#766f76] leading-relaxed">
                Теперь вы не просто накормлены. Вы в восторге. Вы чувствуете заботу. Вот разница между статичным сайтом и сайтом, который действительно отвечает.
              </p>
            </div>

            <div className="text-center">
              <p className="text-[24px] text-[#2e2a26] font-bold mb-4">Что если ваш сайт мог бы делать это?</p>
              <p className="text-[18px] text-[#766f76]">
                Отвечайте с учётом контекста. Предвосхищайте следующий шаг.
              </p>
            </div>
          </div>

          {/* Steps */}
          <div className="mb-20">
            <h2 className="text-[14px] font-bold text-[#766f76] uppercase tracking-wider mb-8">
              От вопросов покупателей к лучшим данным
            </h2>

            <p className="text-[18px] text-[#766f76] leading-relaxed mb-8">
              Чат-боты и generic тексты не могут справиться с реальными вопросами ваших покупателей. tgraf может.
            </p>

            <ul className="space-y-4 text-[16px]">
              {[
                "Если посетитель может взаимодействовать с вашим сайтом как с LLM — он останется дольше.",
                "Если он может получить ответы на основе ваших данных — плюс CTA, который работает — он конвертируется.",
                "Если вы можете захватить эти взаимодействия — вы поймёте больше о ваших prospects.",
                "Если вы можете масштабировать это — вы построите масштабируемый engine роста.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-[#2e2a26] text-white rounded-full flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-[#2e2a26]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Flywheel */}
          <div className="mb-20 p-12 bg-[#f4f0ef] rounded-3xl">
            <h2 className="text-[28px] font-bold text-[#2e2a26] mb-8 text-center">
              Маховик tgraf
            </h2>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Engage", desc: "Создавайте вовлечение с помощью branded ответов" },
                { title: "Convert", desc: "Драйвите конверсию с помощью context-aware следующих шагов" },
                { title: "Understand", desc: "Получайте знания о том, что реально движет намерениями" },
                { title: "Amplify", desc: "Ощутите amplification через каждый канал" },
              ].map((item, i) => (
                <div key={i} className="text-center p-6 bg-white rounded-2xl">
                  <div className="text-[20px] font-bold text-[#2e2a26] mb-2">{item.title}</div>
                  <p className="text-[14px] text-[#766f76]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center mb-12">
            <h2 className="text-[28px] md:text-[36px] font-bold text-[#2e2a26] mb-4">
              Вершина вашей воронки протекает.
            </h2>
            <p className="text-[18px] text-[#766f76]">
              Мы закрываем leak.
            </p>
          </div>

          <div className="text-center p-12 bg-[#2e2a26] rounded-3xl text-white">
            <p className="text-[18px] leading-relaxed mb-8">
              tgraf — это top-of-funnel слой для современной эпохи. Слой, который отвечает. Конвертирует. Учится. Улучшается.
              Если вы готовы дать вашим покупателям white glove experience — tgraf готов помочь.
            </p>

            <a
              href="mailto:tgraf@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#2e2a26] text-[16px] font-semibold rounded-full hover:bg-[#f4f0ef] transition-all"
            >
              Увидеть в действии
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
