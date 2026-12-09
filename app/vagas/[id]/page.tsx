import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { listarVagas, buscarVaga, buscarEmpresa } from "@/lib/api";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import Seta from "@/components/Seta";
import { ENTRAR } from "@/components/ui/movimento";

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

const CHIP = "rounded-sm border border-borda bg-superficie px-2 py-1";

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    notFound();
  }

  const empresa = await buscarEmpresa(vaga.empresaSlug);
  const publicada = new Date(vaga.publicadaEm).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="mx-auto max-w-5xl">
      <Link href="/vagas" className="group inline-block text-sm text-suave hover:text-principal">
        <span aria-hidden="true">←</span> Voltar para as vagas
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_21rem] lg:items-start">
        <article className={`${ENTRAR} min-w-0`}>
          <header>
            <div className="flex items-start justify-between gap-4">
              <Link
                href={`/empresas/${vaga.empresaSlug}`}
                className="text-sm font-bold text-nome no-underline hover:underline"
              >
                {vaga.empresa}
              </Link>
              <BotaoCopiarLink />
            </div>

            <h1 className="mt-1 !mb-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              {vaga.titulo}
            </h1>
            <p className="m-0 text-suave">
              {vaga.local} · publicada em {publicada}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5 p-0 text-xs font-semibold text-suave">
              <li className={`list-none ${CHIP}`}>{vaga.area}</li>
              <li className={`list-none ${CHIP}`}>{vaga.senioridade}</li>
              {vaga.aceitaIniciante && (
                <li className="list-none rounded-sm bg-sucesso-fundo px-2 py-1 text-sucesso">
                  aceita quem está começando
                </li>
              )}
            </ul>
          </header>

          <div className="mt-8 border-t border-borda pt-6">
            <h2 className="!mt-0 text-xl font-extrabold tracking-tight">Sobre a vaga</h2>
            <DescricaoDaVaga texto={vaga.descricao} />
          </div>
        </article>

        <aside className={`${ENTRAR} space-y-4 lg:sticky lg:top-24`} style={{ "--i": 2 } as React.CSSProperties}>
          <div className="rounded-md border border-borda bg-superficie p-5">
            <FormularioDeCandidatura tituloDaVaga={vaga.titulo} vagaId={vaga.id} />
          </div>

          {empresa && (
            <div className="rounded-md border border-borda p-5 text-sm">
              <h2 className="!m-0 text-xs font-bold tracking-widest text-suave uppercase">Sobre a empresa</h2>
              <p className="mt-2 mb-1 font-bold text-nome">{empresa.nome}</p>
              <p className="mt-0 mb-3 text-suave">
                {empresa.sobre.length > 150 ? `${empresa.sobre.slice(0, 150).trimEnd()}…` : empresa.sobre}
              </p>
              <Link href={`/empresas/${empresa.slug}`} className="group font-bold">
                Ver a página da empresa <Seta />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
