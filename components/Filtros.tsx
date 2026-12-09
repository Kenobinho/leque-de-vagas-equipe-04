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
  const toggleArea = (area: string) => {
    if (areasSelecionadas.includes(area)) {
      setAreasSelecionadas(areasSelecionadas.filter((item) => item !== area));
    } else {
      setAreasSelecionadas([...areasSelecionadas, area]);
    }
  };

  return (
    <aside className="filtros-card">
      <div className="filtros-cabecalho">
        <h2 className="filtros-titulo-principal">Filtros de Vagas</h2>
        <button
          type="button"
          onClick={onLimparFiltros}
          className="filtros-btn-limpar"
        >
          Limpar Filtros
        </button>
      </div>

      {/* 1. Busca por título ou empresa */}
      <section className="filtros-grupo">
        <label htmlFor="busca-input" className="filtros-rotulo-campo">
          Buscar por cargo ou empresa
        </label>
        <input
          id="busca-input"
          type="text"
          value={buscaTexto}
          onChange={(e) => setBuscaTexto(e.target.value)}
          placeholder="Ex: Front-end, Júnior, Aurora..."
          className="filtros-input-texto"
        />
      </section>

      <hr className="filtros-divisor" />

      {/* 2. Área */}
      <section className="filtros-grupo">
        <h3 className="filtros-titulo-secao">Área</h3>
        <div className="filtros-lista-opcoes">
          {areasDisponiveis.map((area) => (
            <label key={area} className="filtros-checkbox-item">
              <input
                type="checkbox"
                checked={areasSelecionadas.includes(area)}
                onChange={() => toggleArea(area)}
                className="filtros-checkbox"
              />
              <span className="filtros-texto-opcao">{area}</span>
            </label>
          ))}
        </div>
      </section>

      <hr className="filtros-divisor" />

      {/* 3. Senioridade */}
      <section className="filtros-grupo">
        <div className="filtros-linha-titulo">
          <h3 className="filtros-titulo-secao">Senioridade</h3>
          {nivelSelecionado && (
            <button
              type="button"
              onClick={() => setNivelSelecionado("")}
              className="filtros-btn-limpar-pequeno"
            >
              Limpar
            </button>
          )}
        </div>
        <div className="filtros-linha-radios">
          {niveisDisponiveis.map((nivel) => (
            <label key={nivel} className="filtros-radio-item">
              <input
                type="radio"
                name="senioridade"
                value={nivel}
                checked={nivelSelecionado === nivel}
                onChange={() => setNivelSelecionado(nivel)}
                className="filtros-radio"
              />
              <span className="filtros-texto-opcao">{nivel}</span>
            </label>
          ))}
        </div>
      </section>

      <hr className="filtros-divisor" />

      {/* 4. Aceita iniciante */}
      <section className="filtros-grupo filtros-opcoes-especiais">
        <label className="filtros-checkbox-item">
          <input
            type="checkbox"
            checked={apenasIniciantes}
            onChange={(e) => setApenasIniciantes(e.target.checked)}
            className="filtros-checkbox"
          />
          <span className="filtros-texto-opcao">
            Aceita quem está começando
          </span>
        </label>
      </section>
    </aside>
  );
}
