"use client";

import { useConta } from "./useConta";
import BotaoLink, { classesDoBotaoLink } from "@/components/ui/BotaoLink";

export default function AcaoDaConta() {
  const conta = useConta();

  if (conta === "carregando") {
    return <span aria-hidden="true" className={`${classesDoBotaoLink("secundario")} invisible`}>Criar conta</span>;
  }

  return conta === "logada" ? (
    <BotaoLink href="/painel" variante="secundario">
      Meu painel
    </BotaoLink>
  ) : (
    <BotaoLink href="/cadastro" variante="secundario">
      Criar conta
    </BotaoLink>
  );
}
