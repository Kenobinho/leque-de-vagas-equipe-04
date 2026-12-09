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
  onLimparFiltros: () => void;
}

const CLASSE_CHIP =
  "cursor-pointer rounded-full border border-borda-campo bg-fundo px-3 py-1.5 text-xs font-medium text-principal transition hover:bg-borda aria-pressed:border-principal aria-pressed:bg-principal aria-pressed:text-fundo";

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
      className="flex flex-col gap-5 rounded-2xl border border-borda bg-superficie p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="m-0 text-lg font-bold text-principal">Filtros</h2>
        {temFiltroAtivo && (
          <Botao
            variante="secundario"
            onClick={onLimparFiltros}
            className="px-3 py-1 text-xs"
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
          className="w-full rounded-lg border border-borda-campo bg-fundo px-3.5 py-2.5 text-sm text-principal placeholder:text-suave"
        />
      </div>

      {/* 2. Chips de Área */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-semibold text-principal">Área</h3>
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
            Todas
          </button>
          {areasDisponiveis.map((area) => (
            <button
              key={area}
              type="button"
              aria-pressed={areasSelecionadas.includes(area)}
              onClick={() => alternarArea(area)}
              className={CLASSE_CHIP}
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Chips de Senioridade */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-semibold text-principal">
          Senioridade
        </h3>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por senioridade"
        >
          {niveisDisponiveis.map((nivel) => (
            <button
              key={nivel}
              type="button"
              aria-pressed={nivelSelecionado === nivel}
              onClick={() => alternarNivel(nivel)}
              className={CLASSE_CHIP}
            >
              {nivel}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Chip de Aceita iniciante */}
      <div className="space-y-2 border-t border-borda pt-4">
        <h3 className="m-0 text-sm font-semibold text-principal">
          Experiência
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={apenasIniciantes}
            onClick={() => setApenasIniciantes(!apenasIniciantes)}
            className={CLASSE_CHIP}
          >
            Aceita iniciantes
          </button>
        </div>
      </div>
    </aside>
  );
}
