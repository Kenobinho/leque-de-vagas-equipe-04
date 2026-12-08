import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <li className="rounded-xl border border-borda transition-colors hover:border-borda-campo">
      <Link href={`/vagas/${vaga.id}`} className="block px-4 py-3.5 no-underline">
        <span className="font-semibold">{vaga.titulo}</span>
        <span className="block text-sm text-suave">
          {vaga.empresa} · {vaga.area} · {vaga.senioridade} · {vaga.local}
        </span>
      </Link>
      {vaga.aceitaIniciante && (
        <span className="mb-3.5 ml-4 inline-block rounded-full bg-sucesso-fundo px-2.5 py-1 text-xs font-medium text-sucesso">
          aceita iniciante
        </span>
      )}
    </li>
  );
}