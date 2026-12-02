import { criarVaga } from "./acoes";

export default function NovaVaga() {
    return (
        <form action={criarVaga}>
            <input name="titulo" />
            <button>Publicar</button>
        </form>
    )
}