"use client";

export default function ErroDaEmpresa({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main className="mx-auto max-w-3xl">
            <h1>Não foi possível carregar os dados da empresa</h1>
            <p className="text-suave">O servidor não respondeu corretamente.</p>
            <button
                type="button"
                onClick={reset}
                className="cursor-pointer rounded-md bg-marca px-4 py-2 font-semibold text-sobre-marca transition hover:-translate-y-px motion-reduce:transform-none"
            >
                Tentar novamente
            </button>
        </main>
    );
}