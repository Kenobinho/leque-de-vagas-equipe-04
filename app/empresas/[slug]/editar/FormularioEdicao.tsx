"use client";

import { useActionState } from "react";
import Campo from "@/components/ui/Campo";
import CampoTexto from "@/components/ui/CampoTexto";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Empresa } from "@/lib/tipos";
import { editarEmpresa } from "./acoes";

export default function FormularioEdicao({ empresa }: { empresa: Empresa }) {
    const acao = editarEmpresa.bind(null, empresa.slug);
    const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);

    return (
        <form
            action={acaoDoForm}
            className="mt-6 grid gap-4 rounded-md border border-borda bg-superficie p-6"
        >
            <Campo
                rotulo="Nome"
                name="nome"
                type="text"
                defaultValue={estado.valores.nome ?? empresa.nome}
                erro={estado.erros.nome}
            />

            <CampoTexto
                rotulo="Sobre"
                name="sobre"
                rows={5}
                defaultValue={estado.valores.sobre ?? empresa.sobre}
                erro={estado.erros.sobre}
            />

            <Campo
                rotulo="Site"
                name="site"
                type="url"
                defaultValue={estado.valores.site ?? empresa.site}
                erro={estado.erros.site}
            />

            {estado.mensagem && (
                <p
                    role="alert"
                    data-ok={estado.ok}
                    className="m-0 rounded-lg px-3 py-2 text-sm text-erro data-[ok=true]:bg-sucesso-fundo data-[ok=true]:text-sucesso"
                >
                    {estado.mensagem}
                </p>
            )}

            <div>
                <BotaoDeEnviar enviando="A guardar…">Guardar edição</BotaoDeEnviar>
            </div>
        </form>
    );
}