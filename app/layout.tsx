import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXVORA — Digital Solutions & Web Development Studio",
  description:
    "We help UMKM, startups, and businesses build their digital presence through modern websites, creative design, and affordable digital solutions.",
  openGraph: {
    title: "NEXVORA — Digital Solutions & Web Development Studio",
    description:
      "Affordable, modern, and responsive website solutions for UMKM and startups.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${montserrat.variable} ${plusJakarta.variable}`}>
      <body className="bg-white text-[#181A1F] selection:bg-[#181A1F] selection:text-white">
        {children}
      </body>
    </html>
  );
}