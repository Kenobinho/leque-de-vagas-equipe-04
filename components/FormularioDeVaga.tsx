"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import CampoTexto from "@/components/ui/CampoTexto";
import { ESTADO_INICIAL, type Estado, type Vaga } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: Vaga;
  botao: string;
  enviando: string;
};

export default function FormularioDeVaga({ acao, vaga, botao, enviando }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  const { erros } = estado;

  const valores = estado === ESTADO_INICIAL ? valoresDa(vaga) : estado.valores;

  return (
    <form
      action={acaoDoForm}
      className="grid max-w-lg gap-4"
      key={JSON.stringify(valores)}
    >
      <Campo
        rotulo="Título"
        name="titulo"
        defaultValue={valores.titulo}
        erro={erros.titulo}
      />
      <Campo
        rotulo="Área"
        name="area"
        defaultValue={valores.area}
        erro={erros.area}
      />
      <Campo
        rotulo="Senioridade"
        name="senioridade"
        defaultValue={valores.senioridade}
        erro={erros.senioridade}
      />
      <Campo
        rotulo="Local"
        name="local"
        defaultValue={valores.local}
        erro={erros.local}
      />
      <CampoTexto
        rotulo="Descrição"
        name="descricao"
        defaultValue={valores.descricao}
        erro={erros.descricao}
      />
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={valores.aceitaIniciante === "on"}
          className="h-4 w-4 accent-principal"
        />
        Aceita quem está começando
      </label>

      <div>
        <BotaoDeEnviar enviando={enviando}>{botao}</BotaoDeEnviar>
      </div>

      {estado.mensagem && (
        <p className="m-0 text-sm text-erro" role="alert" id="mensagem">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}

function valoresDa(vaga?: Vaga): Record<string, string> {
  if (!vaga) return {};
  return {
    titulo: vaga.titulo,
    area: vaga.area,
    senioridade: vaga.senioridade,
    local: vaga.local,
    descricao: vaga.descricao,
    ...(vaga.aceitaIniciante ? { aceitaIniciante: "on" } : {}),
  };
}