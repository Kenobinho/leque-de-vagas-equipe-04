import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <li className="grid rounded-md border border-borda bg-superficie transition hover:-translate-y-0.5 hover:border-marca hover:shadow-lg motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none">
      <Link href={`/vagas/${vaga.id}`} className="flex flex-col gap-3 p-4 no-underline">
        <span>
          <span className="block text-sm font-bold text-nome">{vaga.empresa}</span>
          <span className="block font-bold">{vaga.titulo}</span>
        </span>
        <span className="flex flex-wrap gap-1.5 text-xs font-semibold text-suave">
          <span className="rounded-sm bg-fundo px-2 py-1">{vaga.area}</span>
          <span className="rounded-sm bg-fundo px-2 py-1">{vaga.senioridade}</span>
          {vaga.aceitaIniciante && (
            <span className="rounded-sm bg-sucesso-fundo px-2 py-1 text-sucesso">aceita iniciante</span>
          )}
        </span>
        <span className="mt-auto flex justify-between border-t border-borda pt-3 text-sm text-suave">
          {vaga.local}
          <span className="font-bold text-principal">Ver vaga →</span>
        </span>
      </Link>
    </li>
  );
}