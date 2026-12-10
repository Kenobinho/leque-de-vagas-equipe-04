"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SessionProvider, signOut, useSession } from "next-auth/react";

function ConfereAoNavegar() {
  const { status, update } = useSession();
  const caminho = usePathname();
  const ultimaAtualizacao = useRef(update);
  const caminhoAnterior = useRef(caminho);
  const estadoAtual = useRef(status);

  useEffect(() => {
    ultimaAtualizacao.current = update;
    estadoAtual.current = status;
  });

  useEffect(() => {
    if (caminhoAnterior.current === caminho) return;
    caminhoAnterior.current = caminho;
    void (async () => {
      const resposta = await fetch("/api/auth/session", { cache: "no-store" });
      const sessao = await resposta.json();
      if (sessao && Object.keys(sessao).length > 0) {
        await ultimaAtualizacao.current();
      } else if (estadoAtual.current === "authenticated") {
        await signOut({ redirect: false });
      }
    })();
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
