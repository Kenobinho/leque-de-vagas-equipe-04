"use server";

export async function criarVaga(dados: FormData) {
    const titulo = dados.get("titulo");
    console.log("chegou: ", titulo);
}