"use server";
import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

/* (aula 07 · frente 4) Só quem publicou a vaga pode arquivá-la.
   O id escondido no formulário só diz QUAL vaga, nunca SE PODE: buscamos a vaga
   na API para conferir o autorId contra quem está na sessão. */
export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const [quem, vaga] = await Promise.all([
    usuarioAtual(),
    buscarVaga(analise.data.id),
  ]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  await arquivarVaga(vaga.id);
  updateTag("vagas");
}

/* (aula 10 · frente 1) O caminho de volta do arquivar, com a mesma tranca. */
export async function desarquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const [quem, vaga] = await Promise.all([  
    usuarioAtual(),
    buscarVaga(analise.data.id),
  ]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  await desarquivarVaga(vaga.id);
  updateTag("vagas");
}