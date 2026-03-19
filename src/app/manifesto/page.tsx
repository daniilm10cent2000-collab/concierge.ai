import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Манифест — tgraf",
  description: "Наш взгляд на будущее B2B SaaS и роль ИИ в улучшении опыта покупателей",
};

export default function ManifestoPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8">
          Манифест
        </h1>
        
        <div className="prose prose-lg prose-[#766f76] max-w-none space-y-8">
          <p className="text-xl leading-relaxed text-[#2e2a26]">
            Мы верим, что будущее B2B SaaS — это персонализированный опыт для каждого покупателя.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Проблема сегодня
          </h2>
          <p>
            B2B покупатели приходят на ваш сайт с вопросами. Они ищут ответы на сложные вопросы о вашем продукте, ценах, интеграциях. И чаще всего они не находят ответов — или находят устаревшую документацию.
          </p>
          <p>
            Результат? Потерянные лиды, увеличенный цикл продаж, разочарованные клиенты.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Наше решение
          </h2>
          <p>
            tgraf — это не просто чат-бот. Это интеллектуальная система, которая понимает контекст вашего бизнеса и отвечает на вопросы так, как это сделал бы ваш лучший sales-менеджер.
          </p>
          <p>
            Каждый ответ генерируется на основе вашего контента, в вашем стиле общения, с учётом специфики вашей отрасли.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Наши ценности
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-[#2e2a26] rounded-full mt-2.5 flex-shrink-0" />
              <span><strong>Прозрачность</strong> — наш ИИ всегда указывает источники информации</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-[#2e2a26] rounded-full mt-2.5 flex-shrink-0" />
              <span><strong>Приватность</strong> — данные ваших клиентов остаются приватными</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-[#2e2a26] rounded-full mt-2.5 flex-shrink-0" />
              <span><strong>Качество</strong> — мы не жертвуем точностью ради скорости</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-[#2e2a26] rounded-full mt-2.5 flex-shrink-0" />
              <span><strong>Простота</strong> — интеграция за минуты, результат за часы</span>
            </li>
          </ul>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Будущее
          </h2>
          <p>
            Мы только в начале пути. ИИ-ассистенты изменят то, как B2B компании взаимодействуют с покупателями. tgraf — ваш проводник в это будущее.
          </p>
          
          <div className="mt-16 p-8 bg-[#f4f0ef] rounded-2xl">
            <p className="text-lg italic text-[#2e2a26]">
              «Лучший продукт — это не тот, который заменяет человека, а тот, который делает каждого человека лучше.»
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
