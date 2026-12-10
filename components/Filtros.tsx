import type { Numero } from "@/lib/tipos";
import Botao from "@/components/ui/Botao";

interface FiltrosProps {
  buscaTexto: string;
  setBuscaTexto: (val: string) => void;
  areasDisponiveis: string[];
  areasSelecionadas: string[];
  setAreasSelecionadas: (val: string[]) => void;
  niveisDisponiveis: string[];
  nivelSelecionado: string;
  setNivelSelecionado: (val: string) => void;
  apenasIniciantes: boolean;
  setApenasIniciantes: (val: boolean) => void;
  numeros?: Numero;
  onLimparFiltros: () => void;
}

const CLASSE_CHIP =
  "cursor-pointer rounded-full border border-borda-campo bg-fundo px-3 py-1.5 text-xs font-semibold text-principal transition hover:border-marca aria-pressed:border-marca aria-pressed:bg-marca aria-pressed:text-sobre-marca";

function normalizarChave(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function obterContagem(
  mapa: Record<string, number> | undefined,
  chave: string,
): number | undefined {
  if (!mapa) return undefined;
  if (chave in mapa) return mapa[chave];
  const alvo = normalizarChave(chave);
  const encontrada = Object.entries(mapa).find(
    ([item]) => normalizarChave(item) === alvo,
  );
  return encontrada?.[1];
}

export default function Filtros({
  buscaTexto,
  setBuscaTexto,
  areasDisponiveis,
  areasSelecionadas,
  setAreasSelecionadas,
  niveisDisponiveis,
  nivelSelecionado,
  setNivelSelecionado,
  apenasIniciantes,
  setApenasIniciantes,
  numeros,
  onLimparFiltros,
}: FiltrosProps) {
  const temFiltroAtivo =
    buscaTexto.trim() !== "" ||
    areasSelecionadas.length > 0 ||
    nivelSelecionado !== "" ||
    apenasIniciantes;

  const alternarArea = (area: string) => {
    if (areasSelecionadas.includes(area)) {
      setAreasSelecionadas(areasSelecionadas.filter((item) => item !== area));
    } else {
      setAreasSelecionadas([...areasSelecionadas, area]);
    }
  };

  const alternarNivel = (nivel: string) => {
    setNivelSelecionado(nivelSelecionado === nivel ? "" : nivel);
  };

  return (
    <aside
      aria-label="Filtros de vagas"
      className="flex flex-col gap-5 rounded-md border border-borda bg-superficie p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="m-0 text-lg font-extrabold text-principal">Filtros</h2>
        {temFiltroAtivo && (
          <Botao
            variante="discreto"
            onClick={onLimparFiltros}
            className="text-xs"
          >
            Limpar
          </Botao>
        )}
      </div>

      {/* 1. Busca por palavra-chave */}
      <div>
        <label htmlFor="busca-vagas" className="sr-only">
          Buscar vagas por cargo ou empresa
        </label>
        <input
          id="busca-vagas"
          type="search"
          value={buscaTexto}
          onChange={(e) => setBuscaTexto(e.target.value)}
          placeholder="Buscar cargo ou empresa…"
          className="w-full rounded-md border border-borda-campo bg-fundo px-3.5 py-2.5 text-sm text-principal placeholder:text-suave"
        />
      </div>

      {/* 2. Chips de Área (com porArea vindo de GET /numeros) */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-bold text-principal">Área</h3>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por área"
        >
          <button
            type="button"
            aria-pressed={areasSelecionadas.length === 0}
            onClick={() => setAreasSelecionadas([])}
            className={CLASSE_CHIP}
          >
            Todas{numeros !== undefined ? ` (${numeros.total})` : ""}
          </button>
          {areasDisponiveis.map((area) => {
            const qtd = obterContagem(numeros?.porArea, area);
            return (
              <button
                key={area}
                type="button"
                aria-pressed={areasSelecionadas.includes(area)}
                onClick={() => alternarArea(area)}
                className={CLASSE_CHIP}
              >
                {area}
                {qtd !== undefined ? ` (${qtd})` : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Chips de Senioridade (com porSenioridade vindo de GET /numeros) */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-bold text-principal">Senioridade</h3>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por senioridade"
        >
          {niveisDisponiveis.map((nivel) => {
            const qtd = obterContagem(numeros?.porSenioridade, nivel);
            return (
              <button
                key={nivel}
                type="button"
                aria-pressed={nivelSelecionado === nivel}
                onClick={() => alternarNivel(nivel)}
                className={CLASSE_CHIP}
              >
                {nivel}
                {qtd !== undefined ? ` (${qtd})` : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Chip de Aceita iniciante (com aceitamIniciante vindo de GET /numeros) */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-bold text-principal">Experiência</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={apenasIniciantes}
            onClick={() => setApenasIniciantes(!apenasIniciantes)}
            className={CLASSE_CHIP}
          >
            Aceita quem está começando
            {numeros !== undefined ? ` (${numeros.aceitamIniciante})` : ""}
          </button>
        </div>
      </div>
    </aside>
  );
}
