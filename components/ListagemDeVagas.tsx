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
      <div className="h-96 rounded-xl border border-white/10 bg-linear-to-b from-zinc-900/60 via-zinc-800/35 to-zinc-900/50 p-5 backdrop-blur-sm motion-safe:animate-pulse">
        <div className="h-5 w-36 rounded-full bg-linear-to-r from-zinc-700/50 via-zinc-500/30 to-zinc-700/50" />
        <div className="mt-6 space-y-4">
          <div className="h-9 w-full rounded-lg bg-linear-to-r from-zinc-800/70 via-zinc-700/40 to-zinc-800/70" />
          <div className="h-4 w-24 rounded-full bg-zinc-700/40" />
          <div className="space-y-2.5">
            <div className="h-4 w-3/4 rounded-full bg-zinc-800/60" />
            <div className="h-4 w-2/3 rounded-full bg-zinc-800/60" />
            <div className="h-4 w-1/2 rounded-full bg-zinc-800/60" />
          </div>
        </div>
      </div>

      <div className="mural-conteudo">
        <div className="h-5 w-64 rounded-full border border-white/10 bg-linear-to-r from-zinc-800/60 via-zinc-600/35 to-zinc-800/60 backdrop-blur-sm motion-safe:animate-pulse" />
        <div className="grid gap-4">
          {[0, 1, 2].map((indice) => (
            <div
              key={indice}
              className="h-36 rounded-xl border border-white/10 bg-linear-to-br from-zinc-900/65 via-zinc-800/35 to-zinc-900/50 p-5 backdrop-blur-sm motion-safe:animate-pulse"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-6 w-2/3 rounded-full bg-linear-to-r from-zinc-700/55 via-zinc-500/30 to-zinc-700/55" />
                <div className="h-6 w-20 rounded-full bg-zinc-700/40" />
              </div>
              <div className="mt-3 h-4 w-1/2 rounded-full bg-zinc-800/70" />
              <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-3">
                <div className="h-3.5 w-36 rounded-full bg-zinc-800/70" />
                <div className="h-5 w-28 rounded-full bg-zinc-700/40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
