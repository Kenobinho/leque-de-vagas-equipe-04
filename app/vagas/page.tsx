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
    <div className="mx-auto max-w-6xl py-4">
      <div className="mb-8">
        <p className="mb-1 text-xs font-semibold tracking-widest text-suave uppercase">
          Oportunidades Abertas
        </p>
        <h1 className="m-0 text-3xl font-extrabold text-principal">
          Vagas Disponíveis
        </h1>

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
