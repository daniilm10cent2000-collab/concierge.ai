import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Компания — tgraf",
  description: "Узнайте больше о команде tgraf и нашей миссии",
};

export default function CompanyPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8">
          О компании
        </h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <p className="text-xl leading-relaxed text-[#2e2a26]">
            tgraf — это команда энтузиастов, объединённых идеей улучшения B2B взаимодействий с помощью искусственного интеллекта.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Наша история
          </h2>
          <p>
            Всё началось с простой проблемы: когда мы сами пытались выбрать B2B SaaS продукт, мы часами искали ответы на простые вопросы. Документация устарела, поддержка отвечала медленно, а продавцы были недоступны.
          </p>
          <p>
            Мы поняли: если мы испытываем эти трудности, то и другие испытывают их тоже. Так родилась идея tgraf.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Наша миссия
          </h2>
          <p>
            Сделать каждый B2B сайт умнее. Дать покупателям мгновенные ответы, а компаниям — глубокое понимание потребностей их аудитории.
          </p>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Команда
          </h2>
          <p>
            Мы небольшая, но сплочённая команда с опытом в разработке продуктов, машинном обучении и B2B продажах. Наши офисы расположены в нескольких городах, но мы работаем как единое целое.
          </p>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2e2a26]">5+</div>
              <div className="text-sm text-[#766f76]">лет опыта</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2e2a26]">50+</div>
              <div className="text-sm text-[#766f76]">клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2e2a26]">1M+</div>
              <div className="text-sm text-[#766f76]">ответов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2e2a26]">99.9%</div>
              <div className="text-sm text-[#766f76]">uptime</div>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-[#2e2a26] mt-12 mb-4">
            Контакты
          </h2>
          <p>
            Хотите узнать больше? Свяжитесь с нами:
          </p>
          <ul className="space-y-2">
            <li>
              <strong>Email:</strong> <a href="mailto:tgraf@gmail.com" className="text-[#2e2a26] underline">tgraf@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
