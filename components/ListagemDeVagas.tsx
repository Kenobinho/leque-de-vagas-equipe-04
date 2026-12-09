import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function ListagemDeVagas() {
  const vagas = await listarVagas();

  return <MuralDeVagas vagas={vagas} />;
}

export function ListagemEsqueleto() {
  return (
    <div
      className="grid grid-cols-1 items-start gap-6 md:grid-cols-[280px_minmax(0,1fr)] lg:gap-8"
      aria-hidden="true"
    >
      <div className="h-80 rounded-2xl border border-borda bg-linear-to-b from-superficie via-borda to-superficie p-5 motion-safe:animate-pulse">
        <div className="h-5 w-28 rounded-full bg-borda" />
        <div className="mt-5 space-y-4">
          <div className="h-10 w-full rounded-lg bg-borda" />
          <div className="flex flex-wrap gap-2 pt-2">
            <div className="h-7 w-16 rounded-full bg-borda" />
            <div className="h-7 w-20 rounded-full bg-borda" />
            <div className="h-7 w-16 rounded-full bg-borda" />
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="h-5 w-64 max-w-full rounded-full border border-borda bg-linear-to-r from-superficie via-borda to-superficie motion-safe:animate-pulse" />
        <div className="grid gap-4">
          {[0, 1, 2].map((indice) => (
            <div
              key={indice}
              className="h-36 rounded-xl border border-borda bg-linear-to-br from-superficie via-borda to-superficie p-5 motion-safe:animate-pulse"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-6 w-2/3 rounded-full bg-borda" />
                <div className="h-6 w-24 rounded-full bg-borda" />
              </div>
              <div className="mt-3 h-4 w-1/2 rounded-full bg-borda" />
              <div className="mt-6 flex items-center justify-between border-t border-borda pt-3">
                <div className="h-3.5 w-36 rounded-full bg-borda" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
