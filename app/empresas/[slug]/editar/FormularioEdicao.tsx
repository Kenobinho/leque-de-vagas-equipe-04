"use client";

import { useActionState } from "react";
import { ESTADO_INICIAL, type Empresa } from "@/lib/tipos";
import { editarEmpresa } from "./acoes";

export default function FormularioEdicao({ empresa }: { empresa: Empresa }) {
    const acao = editarEmpresa.bind(null, empresa.slug);
    const [estado, acaoDoForm, pendente] = useActionState(acao, ESTADO_INICIAL);

    return (
        <div style={{ marginTop: "32px", marginBottom: "32px", padding: "24px", backgroundColor: "#1f2937", borderRadius: "12px", border: "1px solid #374151" }}>
            <h2 style={{ color: "white", marginBottom: "16px", fontSize: "1.2rem" }}>
                Editar perfil de {empresa.nome}
            </h2>

            <form action={acaoDoForm} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", color: "white" }}>
                    Nome
                    <input
                        name="nome"
                        type="text"
                        defaultValue={estado.valores.nome ?? empresa.nome}
                        style={{ padding: "10px", borderRadius: "6px", backgroundColor: "#374151", color: "white", border: "1px solid #4b5563" }}
                    />
                    {estado.erros.nome && (
                        <span style={{ color: "#ef4444", fontSize: "0.9rem" }}>{estado.erros.nome}</span>
                    )}
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: "6px", color: "white" }}>
                    Sobre
                    <textarea
                        name="sobre"
                        rows={4}
                        defaultValue={estado.valores.sobre ?? empresa.sobre}
                        style={{ padding: "10px", borderRadius: "6px", backgroundColor: "#374151", color: "white", border: "1px solid #4b5563", fontFamily: "inherit" }}
                    />
                    {estado.erros.sobre && (
                        <span style={{ color: "#ef4444", fontSize: "0.9rem" }}>{estado.erros.sobre}</span>
                    )}
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: "6px", color: "white" }}>
                    Site
                    <input
                        name="site"
                        type="url"
                        defaultValue={estado.valores.site ?? empresa.site}
                        style={{ padding: "10px", borderRadius: "6px", backgroundColor: "#374151", color: "white", border: "1px solid #4b5563" }}
                    />
                    {estado.erros.site && (
                        <span style={{ color: "#ef4444", fontSize: "0.9rem" }}>{estado.erros.site}</span>
                    )}
                </label>

                {estado.mensagem && (
                    <p style={{ color: "#ef4444", fontSize: "0.9rem", margin: 0 }}>{estado.mensagem}</p>
                )}

                <button
                    type="submit"
                    disabled={pendente}
                    style={{
                        padding: "10px 16px",
                        backgroundColor: "#3b82f6",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: pendente ? "not-allowed" : "pointer",
                        fontWeight: "bold",
                        alignSelf: "flex-start",
                        opacity: pendente ? 0.7 : 1,
                    }}
                >
                    {pendente ? "A guardar..." : "Guardar edição"}
                </button>
            </form>
        </div>
    );
}