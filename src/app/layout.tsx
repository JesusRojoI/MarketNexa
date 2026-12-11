import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CartProvider } from "@/components/CartProvider";
import { RevealObserver } from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "MarketNexa — Diseño de marca, IA y dirección creativa",
  description:
    "Un estudio que une inteligencia artificial con dirección creativa humana para construir identidades, contenido editorial, ebooks y sistemas visuales de marca.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://marketnexa.com.mx"),
  icons: { icon: "/isologo.svg" },
  openGraph: {
    title: "MarketNexa — Diseño de marca, IA y dirección creativa",
    description:
      "Identidades, piezas editoriales, ebooks y sistemas de marca donde la IA trabaja bajo criterio humano.",
    url: "https://marketnexa.com.mx",
    siteName: "MarketNexa",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#17102b" />
      </head>
      <body>
        <LanguageProvider>
          <CartProvider>
            <a className="skip-link" href="#content">
              Ir al contenido
            </a>
            <RevealObserver />
            <Header />
            <main id="content" className="site-main">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
