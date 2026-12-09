"use client";

import { useState } from "react";
import Link from "next/link";
import { Vaga } from "@/lib/tipos";
import { arquivar } from "@/app/vagas/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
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
  // 1. Estados controlados apenas para os campos reais da API:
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

  // Opções derivadas das vagas da API (com fallback padrão caso a lista venha vazia)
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

  // 2. Estado derivado: filtragem sem diferenciar maiúsculas ou acentos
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
    <div className="mural-grid">
      {/* Coluna 1: Filtros alinhados com os campos da API */}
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

      {/* Coluna 2: Contagem + Lista de Vagas */}
      <div className="mural-conteudo">
        <div
          className="flex justify-between text-sm text-suave"
          aria-live="polite"
        >
          <p className="m-0">
            <strong className="font-semibold text-principal">
              {visiveis.length}
            </strong>{" "}
            de {vagas.length} vagas encontradas ·{" "}
            <strong className="font-semibold text-principal">
              {aceitamIniciante}
            </strong>{" "}
            aceitam quem está começando
          </p>
        </div>

        <div className="grid gap-4">
          {visiveis.length === 0 ? (
            <div className="mural-vazio">
              <p className="mural-vazio-titulo">Nenhuma vaga encontrada</p>
              <p className="mural-vazio-texto">
                Não encontramos nenhuma vaga com esses filtros. Tente alterar os
                critérios.
              </p>
              <button
                type="button"
                onClick={limparFiltros}
                className="mural-vazio-botao"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            visiveis.map((vaga) => (
              <article
                key={vaga.id}
                className="group rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-md transition-all hover:border-zinc-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="m-0 text-xl font-bold text-white">
                    <Link
                      href={`/vagas/${vaga.id}`}
                      className="text-white no-underline transition-colors hover:text-blue-400"
                    >
                      {vaga.titulo}
                    </Link>
                  </h2>
                  {vaga.aceitaIniciante && (
                    <span className="shrink-0 rounded-full border border-emerald-800/50 bg-emerald-950/40 px-2.5 py-0.5 text-xs text-emerald-400">
                      Aceita iniciante
                    </span>
                  )}
                </div>

                <p className="mt-2 mb-0 flex flex-wrap items-center gap-2 text-sm text-gray-400">
                  <span className="font-medium text-gray-200">
                    {vaga.empresa}
                  </span>
                  · {vaga.area} · {vaga.senioridade} · {vaga.local}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-3">
                  <span className="font-mono text-xs text-zinc-400">
                    {vaga.publicadaEm
                      ? `Publicada em ${new Date(vaga.publicadaEm).toLocaleDateString("pt-BR")}`
                      : ""}
                  </span>

                  <form action={arquivar}>
                    <input type="hidden" name="id" value={vaga.id} />
                    <BotaoDeEnviar enviando="Arquivando…">
                      Arquivar
                    </BotaoDeEnviar>
                  </form>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
