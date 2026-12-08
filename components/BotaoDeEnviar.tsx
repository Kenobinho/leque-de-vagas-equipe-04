"use client";

import { useFormStatus } from "react-dom";
import Botao from "@/components/ui/Botao";

export default function BotaoDeEnviar({
  children,
  enviando = "Enviando...",
}: {
  children: React.ReactNode;
  enviando?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Botao type="submit" disabled={pending}>
      {pending ? enviando : children}
    </Botao>
  );
}