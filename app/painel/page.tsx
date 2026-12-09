import Link from "next/link";
import { redirect } from "next/navigation";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { apagar } from "@/app/vagas/[id]/editar/acoes";

import {
  listarCandidaturasDaPessoa,
  listarVagasDoAutor,
  listarArquivadasDoAutor,
} from "@/lib/api";

import {
  podeCandidatar,
  podePublicar,
} from "@/lib/permissoes";

import { usuarioAtual } from "@/lib/sessao";
import { retirarCandidatura, sair } from "./acoes";

export default async function PainelPage() {
  const quem = await usuarioAtual();

  // Se não estiver autenticado, vai para a página de login.
  if (!quem) {
    redirect("/entrar");
  }

  // ─── PAINEL DA PESSOA CANDIDATA ─────────────────

  if (podeCandidatar(quem)) {
    const candidaturas = await listarCandidaturasDaPessoa(quem.id);

    return (
      <main>
        <h1>Meu painel</h1>

        <section>
          <h2>Olá, {quem.nome}!</h2>
          <p>{quem.email}</p>

          <h3>Minhas candidaturas</h3>

          {candidaturas.length === 0 ? (
            <p>Você ainda não realizou nenhuma candidatura.</p>
          ) : (
            <ul>
              {candidaturas.map((candidatura) => (
                <li key={candidatura.id}>
                  <h4>{candidatura.vaga.titulo}</h4>

                  <p>
                    Empresa: {candidatura.vaga.empresa}
                  </p>

                  <p>
                    Enviada em:{" "}
                    {new Date(candidatura.enviadaEm).toLocaleDateString(
                      "pt-BR",
                    )}
                  </p>

                  <Link href={`/vagas/${candidatura.vaga.id}`}>
                    Visualizar vaga
                  </Link>

                  <form action={retirarCandidatura}>
                    <input
                      type="hidden"
                      name="candidaturaId"
                      value={candidatura.id}
                    />

                    <button type="submit">
                      Retirar candidatura
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form action={sair}>
          <button type="submit">Sair da conta</button>
        </form>
      </main>
    );
  }

  // ─── PAINEL DA EMPRESA ─────────────────

  if (podePublicar(quem)) {
    const [vagas, vagasArquivadas] = await Promise.all([
      listarVagasDoAutor(quem.id),
      listarArquivadasDoAutor(quem.id),
    ]);

    const vagasAtivas = vagas.filter((vaga) => !vaga.arquivada);

    return (
      <main>
        <h1>Painel da empresa</h1>

        <section>
          <h2>Olá, {quem.nome}!</h2>
          <p>{quem.email}</p>
          <p>Empresa: {quem.empresaSlug}</p>

          <h3>Gerenciar empresa</h3>

          <Link href={`/empresas/${quem.empresaSlug}/editar`}>
            Editar dados da empresa
          </Link>

          <h3>Minhas vagas</h3>

          <Link href="/vagas/nova">
            Publicar nova vaga
          </Link>

          {vagasAtivas.length === 0 ? (
            <p>Você ainda não possui vagas ativas.</p>
          ) : (
            <ul>
              {vagasAtivas.map((vaga) => (
                <li key={vaga.id}>
                  <h4>{vaga.titulo}</h4>

                  <p>Área: {vaga.area}</p>

                  <Link href={`/vagas/${vaga.id}`}>
                    Visualizar vaga
                  </Link>

                  {" | "}

                  <Link href={`/vagas/${vaga.id}/editar`}>
                    Editar vaga
                  </Link>

                  <form action={arquivar}>
                    <input type="hidden" name="id" value={vaga.id} />
                    <BotaoDeEnviar enviando="Arquivando…">
                      Arquivar
                    </BotaoDeEnviar>
                  </form>

                  <BotaoDeApagar
                    acao={apagar.bind(null, vaga.id)}
                    pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
                    enviando="Apagando…"
                  >
                    Apagar
                  </BotaoDeApagar>
                </li>
              ))}
            </ul>
          )}

          <h3>Vagas arquivadas</h3>

          {vagasArquivadas.length === 0 ? (
            <p>Você não possui vagas arquivadas.</p>
          ) : (
            <ul>
              {vagasArquivadas.map((vaga) => (
                <li key={vaga.id}>
                  <h4>{vaga.titulo}</h4>

                  <p>Área: {vaga.area}</p>

                  <Link href={`/vagas/${vaga.id}`}>
                    Visualizar vaga
                  </Link>

                  <form action={desarquivar}>
                    <input type="hidden" name="id" value={vaga.id} />
                    <BotaoDeEnviar enviando="Desarquivando…">
                      Desarquivar
                    </BotaoDeEnviar>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form action={sair}>
          <button type="submit">Sair da conta</button>
        </form>
      </main>
    );
  }

  // Caso exista uma conta com papel não reconhecido.
  return (
    <main>
      <h1>Acesso não disponível</h1>
      <p>Não foi possível identificar o tipo da sua conta.</p>

      <form action={sair}>
        <button type="submit">Sair da conta</button>
      </form>
    </main>
  );
}