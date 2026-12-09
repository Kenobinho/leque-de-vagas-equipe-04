import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { listarVagas, buscarVaga } from "@/lib/api";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const vagas = await listarVagas();
  return vagas.map((vaga) => ({ id: String(vaga.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) return { title: "Vaga não encontrada · Leque de Vagas" };

  return {
    title: `${vaga.titulo} · ${vaga.empresa}`,
    description: vaga.descricao.slice(0, 150),
  };
}

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Link href="/vagas" className="inline-block text-sm text-suave hover:text-principal">
        ← Voltar para listagem
      </Link>

      <article className="space-y-6 rounded-xl border border-borda bg-superficie p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-borda px-3 py-1 text-xs font-medium text-suave">
            {vaga.area}
          </span>
          <span className="rounded-full border border-borda px-3 py-1 text-xs font-medium text-suave">
            {vaga.senioridade}
          </span>
          {vaga.aceitaIniciante && (
            <span className="rounded-full bg-sucesso-fundo px-3 py-1 text-xs font-medium text-sucesso">
              Aceita quem está começando
            </span>
          )}
        </div>

        <div>
          <h1>{vaga.titulo}</h1>
          <p className="text-suave">
            <strong className="text-principal">{vaga.empresa}</strong> · {vaga.local}
          </p>
        </div>

        <div className="border-t border-borda pt-6">
          <h2>Sobre a vaga</h2>
          <DescricaoDaVaga texto={vaga.descricao} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-borda pt-6">
          <BotaoCopiarLink />
        </div>

      
        <section className="border-t border-borda pt-8 mt-8">
          <h2 className="text-xl font-bold mb-4">Candidatar-se a esta vaga</h2>
          <FormularioDeCandidatura tituloDaVaga={vaga.titulo} vagaId={vaga.id} />
        </section>
      </article>
    </section>
  );
}