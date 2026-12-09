import { buscarNumeros, listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function ListagemDeVagas() {
  const [vagas, numeros] = await Promise.all([
    listarVagas(),
    buscarNumeros(),
  ]);

  return <MuralDeVagas vagas={vagas} numeros={numeros} />;
}

export function ListagemEsqueleto() {
  return (
    <div
      className="grid grid-cols-1 items-start gap-6 md:grid-cols-[260px_minmax(0,1fr)] lg:gap-8"
      aria-hidden="true"
    >
      <div className="h-80 rounded-md border border-borda bg-superficie p-5 motion-safe:animate-pulse">
        <div className="h-5 w-28 rounded-full bg-borda" />
        <div className="mt-5 space-y-4">
          <div className="h-10 w-full rounded-md bg-borda" />
          <div className="flex flex-wrap gap-2 pt-2">
            <div className="h-7 w-16 rounded-full bg-borda" />
            <div className="h-7 w-20 rounded-full bg-borda" />
            <div className="h-7 w-16 rounded-full bg-borda" />
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="h-5 w-64 max-w-full rounded-full bg-borda motion-safe:animate-pulse" />
        <div className="grid gap-4 lg:grid-cols-2">
          {[0, 1, 2, 3].map((indice) => (
            <div
              key={indice}
              className="h-40 rounded-md border border-borda bg-superficie p-4 motion-safe:animate-pulse"
            >
              <div className="h-4 w-24 rounded-full bg-borda" />
              <div className="mt-2 h-5 w-3/4 rounded-full bg-borda" />
              <div className="mt-4 flex gap-2">
                <div className="h-6 w-20 rounded-sm bg-borda" />
                <div className="h-6 w-16 rounded-sm bg-borda" />
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-borda pt-3">
                <div className="h-3.5 w-24 rounded-full bg-borda" />
                <div className="h-3.5 w-20 rounded-full bg-borda" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
