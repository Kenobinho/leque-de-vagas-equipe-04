"use client";

import { useActionState, useState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeCandidatura({
  tituloDaVaga,
  vagaId,
}: {
  tituloDaVaga: string;
  vagaId: string;
}) {
  const [rascunho, setRascunho] = useState("");
  const [habilidades, setHabilidades] = useState<string[]>([]);

  const acaoComVaga = enviarCandidatura.bind(null, vagaId);

  const [estado, formAction] = useActionState(
    acaoComVaga,
    ESTADO_INICIAL,
  );

  function adicionarHabilidade() {
    const habilidade = rascunho.trim();

    if (habilidade === "") {
      return;
    }

    if (habilidades.length >= 20) {
      return;
    }

    setHabilidades([...habilidades, habilidade]);
    setRascunho("");
  }

  function removerHabilidade(indexParaRemover: number) {
    const listaFiltrada = habilidades.filter(
      (_, index) => index !== indexParaRemover,
    );

    setHabilidades(listaFiltrada);
  }

  if (estado.ok) {
    return (
      <div className="sucesso">
        <h2>Candidatura enviada!</h2>
        <p>{estado.mensagem}</p>
        <p>Vaga: {tituloDaVaga}</p>
      </div>
    );
  }

  return (
    <form action={formAction}>
      <h3 className="!mt-0 text-lg font-bold">Candidatar-se para: {tituloDaVaga}</h3>

      <div>
        <label htmlFor="habilidade">
          Adicionar habilidades:
        </label>

        <div>
          <input
            id="habilidade"
            type="text"
            name="habilidades"
            value={rascunho}
            onChange={(e) => setRascunho(e.target.value)}
            placeholder="Ex.: JavaScript"
          />

          <button
            type="button"
            onClick={adicionarHabilidade}
            disabled={habilidades.length >= 20}
          >
            Adicionar na lista
          </button>
        </div>

        <ul>
          {habilidades.map((item, index) => (
            <li key={`${item}-${index}`}>
              {item}

              <input
                type="hidden"
                name="habilidades"
                value={item}
              />

              <button
                type="button"
                onClick={() => removerHabilidade(index)}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>

        {estado.erros.habilidades && (
          <p role="alert">{estado.erros.habilidades}</p>
        )}
      </div>

      {estado.mensagem && (
        <p role="alert">{estado.mensagem}</p>
      )}

      <BotaoDeEnviar>
        Enviar candidatura
      </BotaoDeEnviar>
    </form>
  );
}