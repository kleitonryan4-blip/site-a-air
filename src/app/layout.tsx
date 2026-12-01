import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Fredoka, Playfair } from "next/font/google";
import { empresa, seo } from "@/config/site";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fredoka",
  display: "swap",
});

/** Serifa do wordmark "Lay's" — igual à logo da fachada. */
const playfair = Playfair({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#790044",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(empresa.dominio),
  title: {
    default: seo.title,
    template: `%s | ${empresa.nome}`,
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: empresa.nome,
  authors: [{ name: empresa.nome }],
  category: "Alimentação",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: empresa.dominio,
    siteName: empresa.nome,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: "/icon.svg",
        width: 512,
        height: 512,
        alt: empresa.nome,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/icon.svg"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icon.svg", sizes: "512x512", type: "image/svg+xml" }],
  },
};

/** Dados estruturados — apenas informações CONFIRMADAS pela empresa. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: empresa.nome,
  slogan: empresa.slogan,
  description: empresa.descricao,
  url: empresa.dominio,
  logo: `${empresa.dominio}/icon.svg`,
  servesCuisine: "Açaí",
  acceptsReservations: false,
  potentialAction: {
    "@type": "ContactAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `https://wa.me/${empresa.whatsappNumero}`,
    },
    name: "Fazer pedido pelo WhatsApp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable} ${fredoka.variable} ${playfair.variable}`}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amarelo focus:px-5 focus:py-3 focus:font-bold focus:text-roxo-escuro"
        >
          Pular para o conteúdo
        </a>

        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
