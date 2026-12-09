import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import SessaoProvider from "@/components/SessaoProvider";

const manrope = Manrope({ subsets: ["latin"], variable: "--fonte-manrope" });

export const metadata: Metadata = {
  title: "Leque de Vagas",
  description: "Vagas de tecnologia para quem está migrando de carreira",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={manrope.variable}>
      <body className="flex min-h-screen flex-col bg-fundo font-sans text-principal antialiased">
        <SessaoProvider>
          <Cabecalho />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
          <Rodape />
        </SessaoProvider>
      </body>
    </html>
  );
}
