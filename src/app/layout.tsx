import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/shell/TopBar";
import { CommandK } from "@/components/CommandK";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Tradeway",
  description:
    "Plataforma de microagentes de IA para operaciones de exportación",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${inter.className} ${jetbrainsMono.variable} bg-spatial h-dvh overflow-hidden flex flex-col`}
      >
        <TopBar />
        <div className="flex flex-1 min-h-0">{children}</div>
        <CommandK />
      </body>
    </html>
  );
}
