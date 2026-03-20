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
    <section className="py-20 bg-[#2e2a26] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-center text-sm font-medium text-white/40 uppercase tracking-[0.2em]">
          Каждый вопрос — это возможность
        </p>
      </div>
      
      <div className="relative">
        <div className="flex gap-16 md:gap-24 animate-ticker">
          {logos.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 text-2xl md:text-4xl font-bold text-white/10 whitespace-nowrap"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-20 text-center">
        <p className="text-lg md:text-xl text-white/60 leading-relaxed">
          tgraf создан для того, чтобы помочь вам вовлекать покупателей в реальном времени, 
          конвертировать интерес в действия, понимать намерения с ясностью и масштабировать охват вашего бренда.
        </p>
      </div>
    </section>
  );
}
