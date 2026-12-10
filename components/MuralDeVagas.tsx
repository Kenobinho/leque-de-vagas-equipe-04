"use client";

import { useSearchParams } from "next/navigation";
import type { Numero, Vaga } from "@/lib/tipos";
import Botao from "@/components/ui/Botao";
import { LISTA_ENTRADA } from "@/components/ui/movimento";
import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";

interface MuralDeVagasProps {
  vagas: Vaga[];
  numeros?: Numero;
}

const AREAS_PADRAO = ["Front-end", "Back-end", "Dados", "QA", "Design"];
const NIVEIS_PADRAO = ["Estágio", "Júnior", "Pleno", "Sênior"];

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function MuralDeVagas({ vagas, numeros }: MuralDeVagasProps) {
  const searchParams = useSearchParams();
  const buscaTexto = searchParams.get("busca") ?? "";
  const areasSelecionadas = searchParams.getAll("area");
  const nivelSelecionado = searchParams.get("senioridade") ?? "";
  const apenasIniciantes = searchParams.get("iniciante") === "1";

  function atualizarURL(
    alterar: (params: URLSearchParams) => void,
    historico: "push" | "replace" = "push",
  ) {
    const params = new URLSearchParams(searchParams.toString());
    alterar(params);

    const url = new URL(window.location.href);
    url.search = params.toString();
    const href = url.toString();

    if (historico === "replace") {
      window.history.replaceState(null, "", href);
    } else {
      window.history.pushState(null, "", href);
    }
  }

  const limparFiltros = () => {
    atualizarURL((params) => {
      params.delete("busca");
      params.delete("area");
      params.delete("senioridade");
      params.delete("iniciante");
    });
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
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
      <Filtros
        buscaTexto={buscaTexto}
        setBuscaTexto={(valor) =>
          atualizarURL(
            (params) => {
              if (valor === "") params.delete("busca");
              else params.set("busca", valor);
            },
            "replace",
          )
        }
        areasDisponiveis={areasDisponiveis}
        areasSelecionadas={areasSelecionadas}
        setAreasSelecionadas={(areas) =>
          atualizarURL((params) => {
            params.delete("area");
            for (const area of areas) params.append("area", area);
          })
        }
        niveisDisponiveis={niveisDisponiveis}
        nivelSelecionado={nivelSelecionado}
        setNivelSelecionado={(nivel) =>
          atualizarURL((params) => {
            if (nivel === "") params.delete("senioridade");
            else params.set("senioridade", nivel);
          })
        }
        apenasIniciantes={apenasIniciantes}
        setApenasIniciantes={(apenas) =>
          atualizarURL((params) => {
            if (apenas) params.set("iniciante", "1");
            else params.delete("iniciante");
          })
        }
        numeros={numeros}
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
          de {vagas.length} {vagas.length === 1 ? "vaga encontrada" : "vagas encontradas"} ·{" "}
          <strong className="font-semibold text-principal">
            {aceitamIniciante}
          </strong>{" "}
          aceitam quem está começando
        </p>

        <div className="grid gap-4">
          {visiveis.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-md border border-borda bg-superficie px-6 py-12 text-center">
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
            <ul className={`${LISTA_ENTRADA} m-0 grid list-none gap-4 p-0 lg:grid-cols-2`}>
              {visiveis.map((vaga) => (
                <CardDeVaga key={vaga.id} vaga={vaga} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
