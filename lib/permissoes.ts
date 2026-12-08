import type { Quem } from "@/lib/sessao";

/** Publicar vaga: só quem fala por uma empresa. */
export function podePublicar(
  quem: Quem | null,
): quem is Quem & { papel: "empresa"; empresaSlug: string } {
  return quem?.papel === "empresa" && Boolean(quem.empresaSlug);
}

/** Editar e apagar uma vaga: a MESMA regra do arquivar — só quem publicou. */
export function podeEditarVaga(
  quem: Quem | null,
  vaga: { autorId: string | null },
): boolean {
  return podeArquivar(quem, vaga);
}

/** Arquivar e desarquivar: só quem publicou. */
export function podeArquivar(
  quem: Quem | null,
  vaga: { autorId: string | null },
): boolean {
  return quem !== null && vaga.autorId === quem.id;
}

export function podeEditarEmpresa(quem: Quem | null, slug: string): boolean {
  return quem?.papel === "empresa" && quem.empresaSlug === slug;
}

/** Candidatar-se a uma vaga: só pessoas com papel de candidata. */
export function podeCandidatar(
  quem: Quem | null,
): quem is Quem & { papel: "candidata" } {
  return quem?.papel === "candidata";
}
