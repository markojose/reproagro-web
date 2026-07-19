import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import UrgenciasBanner from "@/components/UrgenciasBanner";
import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";
import { sucursales } from "@/config/contacto";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.reproagro.com.ar"),
  title: {
    default: "ReproAgro — Clínica Veterinaria en San Vicente, Misiones",
    template: "%s | ReproAgro",
  },
  description:
    "Clínica veterinaria en San Vicente, Misiones. Atención a grandes y pequeños animales, insumos agroveterinarios y urgencias. Dos sucursales.",
  openGraph: {
    title: "ReproAgro — Clínica Veterinaria",
    description:
      "Atención a grandes y pequeños animales, insumos agroveterinarios y urgencias en San Vicente, Misiones.",
    url: "https://www.reproagro.com.ar",
    siteName: "ReproAgro",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: "ReproAgro Clínica Veterinaria",
    image: "https://www.reproagro.com.ar/logo.png",
    url: "https://www.reproagro.com.ar",
    address: sucursales.map((s) => ({
      "@type": "PostalAddress",
      streetAddress: s.direccion,
      addressLocality: "San Vicente",
      addressRegion: "Misiones",
      addressCountry: "AR",
    })),
  };

  return (
    <html lang="es-AR" className={`${display.variable} ${body.variable}`}>
      <body className="font-body flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <UrgenciasBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatButton />
      </body>
    </html>
  );
}
