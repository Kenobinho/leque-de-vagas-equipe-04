"use client";
import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado) => Promise<Estado>;
  pergunta: string;
  enviando: string;
  children: React.ReactNode;
};

/* (aula 10) Apagar não tem volta, então o navegador pergunta antes. O confirm
   é conveniência: a tranca continua na ação, no servidor. */
export default function BotaoDeApagar({ acao, pergunta, enviando, children }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  return (
    <form
      action={acaoDoForm}
      className="apagar"
      onSubmit={(evento) => {
        if (!confirm(pergunta)) evento.preventDefault();
      }}
    >
      <BotaoDeEnviar enviando={enviando}>{children}</BotaoDeEnviar>
      {estado.mensagem && (
        <p className="erro" role="alert">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}