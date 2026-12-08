import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function ListagemDeVagas() {
  const vagas = await listarVagas();

  return <MuralDeVagas vagas={vagas} />;
}

export function ListagemEsqueleto() {
  return (
    <div
      className="mural-grid"
      aria-label="Carregando listagem de vagas"
    >
      <div className="h-96 rounded-xl border border-zinc-800 bg-zinc-900/60 motion-safe:animate-pulse" />
      <div className="mural-conteudo">
        <div className="h-5 w-64 rounded bg-zinc-800 motion-safe:animate-pulse" />
        <div className="grid gap-4">
          <div className="h-36 rounded-xl border border-zinc-800 bg-zinc-900/60 motion-safe:animate-pulse" />
          <div className="h-36 rounded-xl border border-zinc-800 bg-zinc-900/60 motion-safe:animate-pulse" />
          <div className="h-36 rounded-xl border border-zinc-800 bg-zinc-900/60 motion-safe:animate-pulse" />
        </div>
      </div>
    </div>
  );
}
