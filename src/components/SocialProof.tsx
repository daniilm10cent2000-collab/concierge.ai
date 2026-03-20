export default function SocialProof() {
  const logos = [
    "Startup Co",
    "GrowthLabs",
    "ScaleUp Inc",
    "TechVentures",
    "Innovation Labs",
    "DigitalFirst",
    "Startup Co",
    "GrowthLabs",
    "ScaleUp Inc",
    "TechVentures",
    "Innovation Labs",
    "DigitalFirst",
  ];

  return (
    <section
      className="py-20 bg-[#2e2a26] overflow-hidden"
      data-framer-name="Social Proof"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 mb-12">
        <p className="text-center text-[14px] font-medium text-white/40 uppercase tracking-[0.2em]">
          Каждый вопрос — это возможность
        </p>
      </div>

      <div className="relative">
        <div className="flex gap-16 md:gap-24 animate-ticker">
          {logos.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 text-[24px] md:text-[36px] font-bold text-white/10 whitespace-nowrap"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[960px] mx-auto px-8 md:px-16 mt-20 text-center">
        <p className="text-[18px] md:text-[20px] text-white/60 leading-relaxed">
          tgraf создан для того, чтобы помочь вам вовлекать покупателей в реальном времени,
          конвертировать интерес в действия, понимать намерения и масштабировать охват вашего бренда.
        </p>
      </div>
    </section>
  );
}
