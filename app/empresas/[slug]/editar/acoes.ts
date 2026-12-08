"use server";

import { z } from "zod";    
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { guardarEmpresa } from "@/lib/api";
import type { Estado } from "@/lib/tipos"

const EsquemaDaEmpresa = z.object({
    nome: z.string().min(2, "O nome da empresa é obrigatório"),
    sobre: z.string().min(10, "A descrição da empresa deve ter pelo menos 10 caracteresç"),
    site: z.string().trim().url("O site da empresa deve ser uma URL válida"),
});
   
export async function editarEmpresa(
    slug: string, 
    _estadoAnterior: Estado,
    dados: FormData,
): Promise<Estado> {
    const valores = { 
        nome: String(dados.get("nome") ?? ""),
        sobre: String(dados.get("sobre") ?? ""),
        site: String(dados.get("site") ?? ""),
    };
    
    const analise = EsquemaDaEmpresa.safeParse(valores);
    if (!analise.success) {
        const erros: Record<string, string> = {};
        for (const issue of analise.error.issues) {
            const campo = String(issue.path[0] ?? "");
            if (campo && !erros[campo]) {
                erros[campo] = issue.message;
            }
        }
        return {
            ok: false,
            erros,
            valores,
        };
    }

        const gravou = await guardarEmpresa(slug, analise.data);
         if (!gravou.ok) {
            return {
                ok: false,
                erros: gravou.erros,
                valores,
                mensagem: gravou.mensagem,
            };
        }
        updateTag("empresas");
        updateTag("vagas")
        redirect(`/empresas/${slug}`);
    }

