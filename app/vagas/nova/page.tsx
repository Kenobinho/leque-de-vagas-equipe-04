import { criarVaga } from "./acoes";

export default function NovaVaga() {
    return (
        <form action={criarVaga}>
            <input name="titulo" />
            <input name="empresaSlug" />
            <input name="local" />
            <button>Publicar</button>
        </form>
    )
}