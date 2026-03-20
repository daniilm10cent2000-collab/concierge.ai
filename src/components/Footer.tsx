import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-16 bg-[#fffbf8] border-t border-[#e8e2df]"
      data-framer-name="Footer"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-[24px] font-bold text-[#2e2a26]"
            >
              tgraf
            </Link>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-[#2e2a26] mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#features"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#engage"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Engage
                </Link>
              </li>
              <li>
                <Link
                  href="/#convert"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Convert
                </Link>
              </li>
              <li>
                <Link
                  href="/#understand"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Understand
                </Link>
              </li>
              <li>
                <Link
                  href="/#amplify"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Amplify
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-[#2e2a26] mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/manifesto"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Manifesto
                </Link>
              </li>
              <li>
                <Link
                  href="/company"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Company
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:tgraf@gmail.com"
                  className="text-[#766f76] hover:text-[#2e2a26] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-[#2e2a26] mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-[#766f76] cursor-pointer hover:text-[#2e2a26] transition-colors">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="text-[#766f76] cursor-pointer hover:text-[#2e2a26] transition-colors">
                  Acceptable Use Policy
                </span>
              </li>
              <li>
                <span className="text-[#766f76] cursor-pointer hover:text-[#2e2a26] transition-colors">
                  Data Processing
                </span>
              </li>
              <li>
                <span className="text-[#766f76] cursor-pointer hover:text-[#2e2a26] transition-colors">
                  Cookie Settings
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#e8e2df] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[14px] text-[#766f76]">
            © Copyright 2025 tgraf Technologies, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="mailto:tgraf@gmail.com"
              className="px-5 py-2 bg-[#2e2a26] text-white text-[14px] font-semibold rounded-full hover:bg-[#17112e] transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
