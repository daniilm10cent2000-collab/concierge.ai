import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-16 border-t border-[#e8e2df]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Link href="/" className="text-xl font-bold">
              tgraf
            </Link>
            <div className="flex gap-8">
              <Link href="/#features" className="text-sm text-[#766f76] hover:text-[#2e2a26] transition-colors">
                Возможности
              </Link>
              <Link href="/manifesto" className="text-sm text-[#766f76] hover:text-[#2e2a26] transition-colors">
                Манифест
              </Link>
              <Link href="/company" className="text-sm text-[#766f76] hover:text-[#2e2a26] transition-colors">
                Компания
              </Link>
              <Link href="mailto:tgraf@gmail.com" className="text-sm text-[#766f76] hover:text-[#2e2a26] transition-colors">
                Связаться
              </Link>
            </div>
          </div>
          <p className="text-sm text-[#766f76]">© 2026 tgraf. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
