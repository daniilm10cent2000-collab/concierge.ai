import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import FeatureDetail from "@/components/FeatureDetail";
import Flywheel from "@/components/Flywheel";
import Teams from "@/components/Teams";
import CtaSection from "@/components/CtaSection";
import "./globals.css";

export const metadata: Metadata = {
  title: "tgraf — ИИ-система ответов для B2B SaaS",
  description: "Персонализированная система ответов на вопросы с использованием ИИ для вашего B2B SaaS бренда",
};

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <SocialProof />
        <Features />
        <FeatureDetail
          id="engage"
          title="Engage"
          subtitle="Вовлекать"
          tagline="Вашим покупателям нужны ответы на конкретные вопросы"
          description="Если покупатели не могут найти ответы на вашем сайте, они уйдут к ChatGPT или конкуренту. Concierge вовлекает покупателей с помощью ответов в стиле бренда, обученных на ваших данных."
          points={[
            "Удерживайте посетителей на сайте дольше",
            "Контролируйте повествование вокруг вашего бренда",
            "Превращайте вопросы в ясность и доверие"
          ]}
        />
        <FeatureDetail
          id="convert"
          title="Convert"
          subtitle="Конвертировать"
          tagline="От посещений сайта к записанным демо"
          description="У вас может быть отличный текст, красивый дизайн и идеальные CTA — и всё равно теряется высококонверсионный трафик. Concierge делает конверсию естественным следующим шагом."
          points={[
            "Умные CTA, генерируемые в ходе диалога",
            "Маршрутизация к нужному представителю, региону или календарю",
            "Инсайты о том, какие вопросы реально закрывают сделки"
          ]}
          reverse
        />
        <FeatureDetail
          id="understand"
          title="Understand"
          subtitle="Понимать"
          tagline="Вооружите команду данными о намерениях покупателей"
          description="Перестаньте полагаться на сторонние данные и длительные процессы исследования рынка. Concierge даёт вам прямые сигналы о намерениях от вашей аудитории."
          points={[
            "Выявляйте покупателей на раннем этапе",
            "Понимайте болевые точки покупателей",
            "Улучшайте конверсию демо"
          ]}
        />
        <FeatureDetail
          id="amplify"
          title="Amplify"
          subtitle="Масштабировать"
          tagline="Выводите свой бренд за пределы страницы"
          description="Сегодня — ваш сайт; завтра — весь мир. Concierge помогает вашему бренду появиться там, где ищут покупатели — в LLM, AI-поисковиках и не только."
          points={[
            "Отслеживайте сравнения с конкурентами",
            "Привлекайте больше квалифицированного трафика",
            "Выигрывайте обнаружение за пределами сайта"
          ]}
          reverse
        />
        <Flywheel />
        <Teams />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
