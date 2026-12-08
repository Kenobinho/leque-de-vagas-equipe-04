"use client";


export default function ErroDaEmpresa({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main style={{ padding: "32px 16px", maxWidth: "768px", margin: "0 auto" }}>
            <h1> Não foi possível carregar os dados da empresa</h1>
            <p> O servidor não respondeu corretamente.</p>
            <button
                type="button"
                onClick={reset}
                style={{
                    padding: "10px 16px",
                    backgroundColor: "#3b82f6",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold",
                }}
            >
                Tentar novamente
            </button>
        </main>
    );
}