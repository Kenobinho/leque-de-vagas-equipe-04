"use client";

import Botao from "@/components/ui/Botao";

export default function ErroNasVagas({ reset }: { reset: () => void }) {
  return (
    <section className="space-y-4 rounded-xl border border-borda bg-superficie p-6">
      <h1>Não foi possível carregar ou salvar a vaga</h1>
      <p className="text-suave">
        O servidor não respondeu como esperado. Tente novamente em alguns instantes.
      </p>
      <Botao onClick={reset}>Tentar de novo</Botao>
    </section>
  );
}