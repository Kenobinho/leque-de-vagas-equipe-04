"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SessionProvider, useSession } from "next-auth/react";

function ConfereAoNavegar() {
  const { update } = useSession();
  const caminho = usePathname();
  const ultimaAtualizacao = useRef(update);
  const caminhoAnterior = useRef(caminho);

  useEffect(() => {
    ultimaAtualizacao.current = update;
  });

  useEffect(() => {
    if (caminhoAnterior.current === caminho) return;
    caminhoAnterior.current = caminho;
    void ultimaAtualizacao.current();
  }, [caminho]);

  return null;
}

export default function SessaoProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ConfereAoNavegar />
      {children}
    </SessionProvider>
  );
}
