import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tgraf — ИИ-система ответов для B2B SaaS",
  description: "Персонализированная система ответов на вопросы с использованием ИИ для вашего B2B SaaS бренда. Ответы на вопросы. Привлечение бизнеса.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          /* Framer Fonts */
          @font-face {
            font-family: 'FK Grotesk';
            src: url('/fonts/db2WOtaf5lwzEUvCXdZX2uzknLI.woff2') format('woff2');
            font-weight: 500;
            font-style: normal;
            font-display: swap;
          }
          @font-face {
            font-family: 'FK Grotesk';
            src: url('/fonts/ACBKtTKFna1PZxTIFTbpbOULGbI.woff2') format('woff2');
            font-weight: 700;
            font-style: normal;
            font-display: swap;
          }
          @font-face {
            font-family: 'FK Grotesk';
            src: url('/fonts/x2w3TmMw1QJ6odfuKjH4Z55oWDU.woff2') format('woff2');
            font-weight: 400;
            font-style: normal;
            font-display: swap;
          }
          @font-face {
            font-family: 'GT Alpina Trial';
            src: url('/fonts/ivsGx5TwGOeg1es1gLL6rJpaiOU.woff2') format('woff2');
            font-weight: 500;
            font-style: normal;
            font-display: swap;
          }
          @font-face {
            font-family: 'GT Alpina Trial';
            src: url('/fonts/fkym1AdCeDqu8Ay7S05heZy3w.woff2') format('woff2');
            font-weight: 400;
            font-style: italic;
            font-display: swap;
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          html {
            scroll-behavior: smooth;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
          
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #fffbf8;
            color: #2e2a26;
            line-height: 1.6;
            overflow-x: hidden;
          }
          
          /* Hide Framer editor elements */
          [data-framer-hydrate-v2] {
            display: contents;
          }
          
          /* Custom scrollbar */
          ::-webkit-scrollbar {
            width: 8px;
          }
          ::-webkit-scrollbar-track {
            background: #f4f0ef;
          }
          ::-webkit-scrollbar-thumb {
            background: #766f76;
            border-radius: 4px;
          }
          
          ::selection {
            background: #f4f0ef;
            color: #2e2a26;
          }
        `}</style>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
