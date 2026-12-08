import type { Metadata } from "next";
import Link from "next/link";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { criarVaga } from "./acoes";

export const metadata: Metadata = {
  title: "Publicar vaga · Leque de Vagas",
};

export default async function PublicarVaga() {
  const quem = await usuarioAtual();

  if (!podePublicar(quem)) {
    return (
      <section>
        <h1>Publicar uma vaga</h1>
        <p>Só quem publica por uma empresa pode abrir vaga aqui.</p>
        <p>
          <Link href="/vagas">← todas as vagas</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>Publicar uma vaga</h1>
      <FormularioDeVaga
        acao={criarVaga}
        botao="Publicar vaga"
        enviando="Publicando…"
      />
    </section>
  );
}