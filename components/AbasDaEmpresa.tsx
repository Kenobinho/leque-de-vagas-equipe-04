"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import CardDeVaga from "@/components/CardDeVaga";
import type { Empresa, Vaga } from "@/lib/tipos";
import BotaoLink from "@/components/ui/BotaoLink";
import { ENTRAR, LISTA_ENTRADA } from "@/components/ui/movimento";

const ABAS = ["sobre", "vagas"] as const;
type Aba = (typeof ABAS)[number];

export default function AbasDaEmpresa({
    empresa,
    vagas,
}: {
    empresa: Empresa;
    vagas: Vaga[];
}) {
    const [aba, setAba] = useState<Aba>("sobre");
    const id = useId();
    const botoes = useRef<Record<Aba, HTMLButtonElement | null>>({
        sobre: null,
        vagas: null,
    });

    const rotulos: Record<Aba, string> = {
        sobre: "Sobre",
        vagas: `Vagas (${vagas.length})`,
    };

    function aoTeclar(evento: KeyboardEvent) {
        if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") return;
        evento.preventDefault();
        const passo = evento.key === "ArrowRight" ? 1 : -1;
        const proxima = ABAS[(ABAS.indexOf(aba) + passo + ABAS.length) % ABAS.length];
        setAba(proxima);
        botoes.current[proxima]?.focus();
    }

    return (
        <div className="mt-8">
            <div
                role="tablist"
                aria-label={`Sobre a ${empresa.nome}`}
                className="inline-flex gap-1 rounded-[10px] border border-borda bg-borda/40 p-1"
                onKeyDown={aoTeclar}
            >
                {ABAS.map((nome) => (
                    <button
                        key={nome}
                        ref={(botao) => {
                            botoes.current[nome] = botao;
                        }}
                        type="button"
                        role="tab"
                        id={`${id}-${nome}`}
                        aria-selected={aba === nome}
                        aria-controls={`${id}-painel`}
                        tabIndex={aba === nome ? 0 : -1}
                        onClick={() => setAba(nome)}
                        className="cursor-pointer rounded-[7px] border border-transparent px-4 py-1.5 text-sm font-semibold text-suave transition-all duration-200 ease-out hover:text-principal aria-selected:border-marca/30 aria-selected:bg-superficie aria-selected:text-principal aria-selected:shadow-[0_2px_6px_color-mix(in_srgb,var(--color-principal)_14%,transparent)] motion-reduce:transition-none"
                    >
                        {rotulos[nome]}
                    </button>
                ))}
            </div>

            <div
                key={aba}
                role="tabpanel"
                id={`${id}-painel`}
                aria-labelledby={`${id}-${aba}`}
                tabIndex={0}
                className={`${ENTRAR} mt-6`}
            >
                {aba === "sobre" ? (
                    <p className="m-0 max-w-prose text-lg leading-relaxed">{empresa.sobre}</p>
                ) : vagas.length === 0 ? (
                    <div className="rounded-md border border-dashed border-borda-campo p-8 text-center">
                        <p className="m-0 font-bold">Nenhuma vaga aberta agora</p>
                        <p className="mt-1 mb-4 text-sm text-suave">
                            Veja o que as outras empresas estão publicando.
                        </p>
                        <BotaoLink href="/vagas" variante="secundario">
                            Ver todas as vagas
                        </BotaoLink>
                    </div>
                ) : (
                    <ul className={`${LISTA_ENTRADA} grid gap-4 sm:grid-cols-2`}>
                        {vagas.map((vaga) => (
                            <CardDeVaga key={vaga.id} vaga={vaga} semEmpresa />
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
