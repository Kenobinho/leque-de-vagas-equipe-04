import type { z } from "zod";

export function porCampo(erro: z.ZodError): Record<string, string> {
  const erros: Record<string, string> = {};
  for (const issue of erro.issues) {
    const campo = String(issue.path[0] ?? "");
    if (campo && !erros[campo]) {
      erros[campo] = issue.message;
    }
  }
  return erros;
}

export function valoresDe(dados: FormData): Record<string, string> {
  const valores: Record<string, string> = {};
  for (const [chave, valor] of dados.entries()) {
    if (typeof valor === "string") {
      valores[chave] = valor;
    }
  }
  return valores;
}