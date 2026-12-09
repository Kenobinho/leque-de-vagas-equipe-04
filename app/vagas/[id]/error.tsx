"use client";

import { useEffect } from "react";
import Botao from "@/components/ui/Botao";

export default function ErroDaVaga({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
    useEffect(() => {
        // Registra o erro no console para depuração
        console.error("Erro ao carregar os dados da vaga:", error);
    }, [error]);

    return (
        <div
            role="alert"
            className="my-8 rounded-md border border-erro bg-erro/10 p-6 text-center"
        >
            <h2 className="mb-2 text-xl font-bold text-erro">
                Ops! Algo deu errado ao carregar esta vaga.
            </h2>
            <p className="mb-4 text-suave">
                Não foi possível conectar ao servidor ou a conexão caiu.
            </p>

            {/* O botão reset() tenta carregar a página novamente sem recarregar tudo */}
            <Botao onClick={() => reset()}>Tentar novamente</Botao>
        </div>
    );
}