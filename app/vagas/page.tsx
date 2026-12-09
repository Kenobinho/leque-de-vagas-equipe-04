import type { Metadata } from "next";
import { Suspense } from "react";
import NumerosDoCatalogo from "@/components/NumerosDoCatalogo";
import NumerosEsqueleto from "@/components/NumerosEsqueleto";
import ListagemDeVagas, { ListagemEsqueleto } from "@/components/ListagemDeVagas";

export const metadata: Metadata = {
  title: "Vagas Disponíveis · Leque de Vagas",
  description:
    "Explore oportunidades abertas em tecnologia com filtros por área, senioridade e vagas que aceitam iniciantes.",
};

export default function ListaDeVagas() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-xs text-suave uppercase tracking-widest font-semibold mb-1">
          Oportunidades Abertas
        </p>
        <h1 className="text-3xl font-extrabold text-principal">Vagas Disponíveis</h1>

        <Suspense fallback={<NumerosEsqueleto />}>
          <NumerosDoCatalogo />
        </Suspense>
      </div>

      <Suspense fallback={<ListagemEsqueleto />}>
        <ListagemDeVagas />
      </Suspense>
    </div>
  );
}