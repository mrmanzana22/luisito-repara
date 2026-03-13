import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Luisito Repara | Academia de Reparacion de Dispositivos",
  description:
    "Cursos de capacitacion virtuales y presenciales para convertirte en un profesional experto en reparacion de dispositivos moviles. Certificaciones, mentoria y comunidad.",
  keywords: [
    "reparacion celulares",
    "cursos reparacion",
    "academia",
    "dispositivos moviles",
    "Luis Torres",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
