"use client";

import { useState } from "react";
import Link from "next/link";
import { Vaga } from "@/lib/tipos";
import Botao from "@/components/ui/Botao";
import Filtros from "./Filtros";

interface MuralDeVagasProps {
  vagas: Vaga[];
}

const AREAS_PADRAO = ["Front-end", "Back-end", "Dados", "QA", "Design"];
const NIVEIS_PADRAO = ["Estágio", "Júnior", "Pleno", "Sênior"];

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function MuralDeVagas({ vagas }: MuralDeVagasProps) {
  const [buscaTexto, setBuscaTexto] = useState<string>("");
  const [areasSelecionadas, setAreasSelecionadas] = useState<string[]>([]);
  const [nivelSelecionado, setNivelSelecionado] = useState<string>("");
  const [apenasIniciantes, setApenasIniciantes] = useState<boolean>(false);

  const limparFiltros = () => {
    setBuscaTexto("");
    setAreasSelecionadas([]);
    setNivelSelecionado("");
    setApenasIniciantes(false);
  };

  const areasDisponiveis =
    vagas.length > 0
      ? Array.from(new Set(vagas.map((v) => v.area))).sort((a, b) =>
          a.localeCompare(b, "pt-BR"),
        )
      : AREAS_PADRAO;

  const niveisDasVagas = Array.from(new Set(vagas.map((v) => v.senioridade)));
  const niveisDisponiveis = Array.from(
    new Set([...NIVEIS_PADRAO, ...niveisDasVagas]),
  ).filter((nivel) =>
    vagas.length === 0
      ? true
      : niveisDasVagas.some((n) => normalizar(n) === normalizar(nivel)),
  );

  const termoNormalizado = normalizar(buscaTexto.trim());
  const areasNormalizadas = areasSelecionadas.map(normalizar);
  const nivelNormalizado = normalizar(nivelSelecionado);

  const visiveis = vagas.filter((vaga) => {
    if (termoNormalizado) {
      const bateTitulo = normalizar(vaga.titulo).includes(termoNormalizado);
      const bateEmpresa = normalizar(vaga.empresa).includes(termoNormalizado);
      if (!bateTitulo && !bateEmpresa) {
        return false;
      }
    }

    if (
      areasNormalizadas.length > 0 &&
      !areasNormalizadas.includes(normalizar(vaga.area))
    ) {
      return false;
    }

    if (
      nivelNormalizado &&
      normalizar(vaga.senioridade) !== nivelNormalizado
    ) {
      return false;
    }

    if (apenasIniciantes && !vaga.aceitaIniciante) {
      return false;
    }

    return true;
  });

  const aceitamIniciante = visiveis.filter((v) => v.aceitaIniciante).length;

  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
      <Filtros
        buscaTexto={buscaTexto}
        setBuscaTexto={setBuscaTexto}
        areasDisponiveis={areasDisponiveis}
        areasSelecionadas={areasSelecionadas}
        setAreasSelecionadas={setAreasSelecionadas}
        niveisDisponiveis={niveisDisponiveis}
        nivelSelecionado={nivelSelecionado}
        setNivelSelecionado={setNivelSelecionado}
        apenasIniciantes={apenasIniciantes}
        setApenasIniciantes={setApenasIniciantes}
        onLimparFiltros={limparFiltros}
      />

      <div className="flex min-w-0 flex-col gap-4">
        <p
          className="m-0 text-sm text-suave"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong className="font-semibold text-principal">
            {visiveis.length}
          </strong>{" "}
          de {vagas.length} {vagas.length === 1 ? "vaga" : "vagas"} ·{" "}
          <strong className="font-semibold text-principal">
            {aceitamIniciante}
          </strong>{" "}
          aceitam quem está começando
        </p>

        <div className="grid gap-4">
          {visiveis.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-borda bg-superficie px-6 py-12 text-center">
              <p className="m-0 text-lg font-bold text-principal">
                Nenhuma vaga encontrada
              </p>
              <p className="m-0 max-w-md text-sm text-suave">
                Não encontramos nenhuma vaga com esses filtros. Tente alterar os
                critérios.
              </p>
              <Botao
                variante="secundario"
                onClick={limparFiltros}
                className="mt-2"
              >
                Limpar filtros
              </Botao>
            </div>
          ) : (
            visiveis.map((vaga) => (
              <article
                key={vaga.id}
                className="rounded-xl border border-borda bg-superficie p-5 transition-colors hover:border-borda-campo"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="m-0 text-xl font-bold text-principal">
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="text-principal no-underline hover:underline"
                    >
                      {vaga.titulo}
                    </Link>
                  </h2>
                  {vaga.aceitaIniciante && (
                    <span className="shrink-0 rounded-full bg-sucesso-fundo px-3 py-1 text-xs font-medium text-sucesso">
                      Aceita iniciantes
                    </span>
                  )}
                </div>

                <p className="mt-2 mb-0 flex flex-wrap items-center gap-2 text-sm text-suave">
                  <strong className="font-medium text-principal">
                    {vaga.empresa}
                  </strong>
                  · {vaga.area} · {vaga.senioridade} · {vaga.local}
                </p>

                {vaga.publicadaEm && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-borda pt-3">
                    <span className="font-mono text-xs text-suave">
                      Publicada em{" "}
                      {new Date(vaga.publicadaEm).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
