import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buscarVaga } from "@/lib/api";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import { apagar, editarVaga } from "./acoes";

export const metadata: Metadata = {
  title: "Editar vaga · Leque de Vagas",
};

type Props = { params: Promise<{ id: string }> };

export default async function EditarVaga({ params }: Props) {
  const { id } = await params;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);

  if (!quem) redirect("/entrar");
  if (!vaga) notFound();
  if (!podeEditarVaga(quem, vaga)) {
    return <p>Só quem publicou esta vaga pode editar.</p>;
  }

  return (
    <section>
      <h1>Editar a vaga</h1>
      <p>
        Publicada pela <strong>{vaga.empresa}</strong>.
      </p>
      <FormularioDeVaga
        acao={editarVaga.bind(null, vaga.id)}
        vaga={vaga}
        botao="Salvar alterações"
        enviando="Salvando…"
      />

      <h2>Apagar</h2>
      <p>
        A vaga some do mural, e as candidaturas dela vão junto. Não tem volta:
        se ela só fechou, arquive pelo painel.
      </p>
      <BotaoDeApagar
        acao={apagar.bind(null, vaga.id)}
        pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
        enviando="Apagando…"
      >
        Apagar a vaga
      </BotaoDeApagar>
    </section>
  );
}