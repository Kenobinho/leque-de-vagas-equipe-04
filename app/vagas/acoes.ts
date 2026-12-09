"use server";
import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

/* (frente 4) Arquiva a vaga na API e invalida a etiqueta "vagas" para atualizar
   tanto a listagem quanto os números do catálogo sem recarregar a página.
   A checagem de dono (podeArquivar) entra quando /entrar e /painel estiverem no ar. */
export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  await arquivarVaga(analise.data.id);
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