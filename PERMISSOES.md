#  Permissões — Leque de Vagas

Toda regra de autorização é escrita **uma única vez** em `lib/permissoes.ts` e conferida em **dois lugares**:
1. **Na tela** — decide se mostra ou esconde o botão/formulário.
2. **Na Server Action** — a tranca real no servidor (lê sempre a sessão via `usuarioAtual()`, nunca confia no formulário).

---

## 1. Matriz Visual de Acesso

| Ação                      | Visitante | Candidata | Outra Empresa | Empresa Dona |
| :------------------------ | :-------: | :-------: | :-----------: | :----------: |
| Ver mural, vaga e empresa |    ✅     |    ✅     |      ✅       |      ✅      |
| Criar conta (`/cadastro`) |    ✅     |    —      |      —        |      —       |
| Candidatar-se a uma vaga  |    ❌     |    ✅     |      ❌       |      ❌      |
| Publicar nova vaga        |    ❌     |    ❌     |      ✅*      |      ✅*     |
| Editar perfil da empresa  |    ❌     |    ❌     |      ❌       |      🔒      |
| Arquivar / Desarquivar    |    ❌     |    ❌     |      ❌       |      🔒      |
| Editar / Apagar vaga      |    ❌     |    ❌     |      ❌       |      🔒      |

> **Legenda:**
> - `✅` Permitido
> - `✅*` Qualquer conta de empresa publica, mas sempre **em nome da própria empresa**
> - `🔒` Permitido **somente para quem é dono** (quem publicou a vaga ou representa aquela empresa)
> - `❌` Bloqueado na tela e recusado na Server Action

---

## 2. Regra por Verbo (`Papel` vs. `Dono`)

| Verbo                | Tipo de Regra  | Regra Exata                                              | Função em `lib/permissoes.ts`    |
| :------------------- | :------------- | :------------------------------------------------------- | :------------------------------- |
| **Publicar vaga**    | **Papel**      | `papel === "empresa"` e possui `empresaSlug`             | `podePublicar(quem)`             |
| **Candidatar-se**    | **Papel**      | `papel === "candidata"`                                  | `podeCandidatar(quem)`           |
| **Editar empresa**   | **Papel+Dono** | `papel === "empresa"` e `quem.empresaSlug === slug`      | `podeEditarEmpresa(quem, slug)`  |
| **Arquivar vaga**    | **Dono**       | `vaga.autorId === quem.id` (vale para desarquivar)       | `podeArquivar(quem, vaga)`       |
| **Editar / Apagar**  | **Dono**       | `vaga.autorId === quem.id` (reutiliza `podeArquivar`)    | `podeEditarVaga(quem, vaga)`     |

---

## 3. Casos Especiais

* **Vagas antigas / sem dono (`autorId: null`):**
  Ninguém pode editar, arquivar, desarquivar ou apagar pelo site (`podeArquivar` devolve `false`).

* **Vagas do catálogo inicial (`dados/vagas.json` importadas na API):**
  - Empresas **com conta** (*Aurora Tech* → Ana; *Nuvem Rosa* → Bruno): recebem o `autorId` da respectiva conta e podem ser gerenciadas no `/painel`.
  - Empresas **sem conta**: ficam com `autorId: null` (somente leitura no site).
