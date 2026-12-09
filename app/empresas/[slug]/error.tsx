"use client";

export default function ErroDaEmpresa({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main className="mx-auto max-w-3xl px-4 py-8">
            <h1>Não foi possível carregar os dados da empresa</h1>
            <p className="text-suave">O servidor não respondeu corretamente.</p>
            <button
                type="button"
                onClick={reset}
                className="rounded-lg bg-principal px-4 py-2 font-medium text-fundo hover:opacity-90"
            >
                Tentar novamente
            </button>
        </main>
    );
}