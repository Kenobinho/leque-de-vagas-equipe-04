import type { Metadata } from "next";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";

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
    <html lang="pt-BR">
      <body className="min-h-screen bg-fundo text-principal antialiased">
        <Cabecalho />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
