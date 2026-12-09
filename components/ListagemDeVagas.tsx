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
      <div className="h-96 rounded-md border border-borda bg-superficie p-5 motion-safe:animate-pulse">
        <div className="h-5 w-36 rounded-full bg-borda" />
        <div className="mt-6 space-y-4">
          <div className="h-9 w-full rounded-lg bg-borda" />
          <div className="h-4 w-24 rounded-full bg-borda" />
          <div className="space-y-2.5">
            <div className="h-4 w-3/4 rounded-full bg-borda" />
            <div className="h-4 w-2/3 rounded-full bg-borda" />
            <div className="h-4 w-1/2 rounded-full bg-borda" />
          </div>
        </div>
      </div>

      <div className="mural-conteudo">
        <div className="h-5 w-64 rounded-full bg-borda motion-safe:animate-pulse" />
        <div className="grid gap-4">
          {[0, 1, 2].map((indice) => (
            <div
              key={indice}
              className="h-36 rounded-md border border-borda bg-superficie p-5 motion-safe:animate-pulse"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-6 w-2/3 rounded-full bg-borda" />
                <div className="h-6 w-20 rounded-full bg-borda" />
              </div>
              <div className="mt-3 h-4 w-1/2 rounded-full bg-borda" />
              <div className="mt-6 flex items-center justify-between border-t border-borda pt-3">
                <div className="h-3.5 w-36 rounded-full bg-borda" />
                <div className="h-5 w-28 rounded-full bg-borda" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
