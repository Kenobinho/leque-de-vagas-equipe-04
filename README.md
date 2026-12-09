# Leque de Vagas · equipe leque-de-vagas-equipe-04

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo. Projeto do curso Introdução ao Next.js (NickDev, 2026.2).

- **No ar:** https://SEU-PROJETO.vercel.app
- **Os dados:** API do Leque de Vagas (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`)

## A equipe

| Pessoa             | Frente                   | O que carrega                                                   |
| :----------------- | :----------------------- | :-------------------------------------------------------------- |
| Flávia             | 1 · Vaga                 | A vaga: publicar, editar, apagar, desarquivar                   |
| Lucas Rodrigues    | 2 · Empresa              | A listagem, a página e o perfil da empresa, o painel da empresa |
| Colega da Frente 3 | 3 · Pessoa e candidatura | Entrar, cadastro, candidatura, apagar a conta                   |
| Arthur             | 4 · Busca e números      | O mural, os filtros na URL, os números, arquivar, desistir      |

Um componente é uma partícula de código que é integrada ao sistema, de acordo com sua função original, trazendo praticidade e fluidez ao código, além de facilitar o trabalho de refatoração do código, visto que um único componente pode ser usado inúmeras vezes no nosso código sem que precisemos repeti-lo uma única vez. Assim, não precisamos dar 'CTRL + F' para procurar código quebrado que precisa ser corrigido.

## 🗺️ Rotas da Aplicação

| Rota               | Tipo     | Arquivo de Origem                          | Descrição                                                       |
| :----------------- | :------- | :----------------------------------------- | :-------------------------------------------------------------- |
| `/`                | Estática | `app/page.tsx`                             | Página inicial da plataforma (Home).                            |
| `/vagas`           | Estática | `app/vagas/page.tsx`                       | Listagem geral com todas as vagas disponíveis.                  |
| `/vagas/[id]`      | Dinâmica | `app/vagas/[id]/page.tsx`                  | Detalhes de uma vaga específica (ex: `/vagas/1`).               |
| `/empresas/[slug]` | Dinâmica | `app/empresas/[slug]/page.tsx`             | Perfil corporativo da empresa (ex: `/empresas/tech-solutions`). |
| `/termos`          | Estática | `app/(institucional)/termos/page.tsx`      | Termos e condições de uso da plataforma.                        |
| `/privacidade`     | Estática | `app/(institucional)/privacidade/page.tsx` | Política de privacidade e conformidade com a LGPD.              |

### ⚙️ Rotas Especiais do Sistema (Next.js)

- **Página 404 (`app/not-found.tsx`):** Exibida automaticamente quando o usuário tenta acessar uma rota ou vaga inexistente.
- **Carregamento (`app/loading.tsx`):** Estado visual de espera (_loading_) enquanto as páginas são renderizadas.
- **Tratamento de Erros (`app/error.tsx`):** _Error Boundary_ cliente para capturar falhas inesperadas e permitir tentar novamente via botão.

## 🏢 Frente 2 · Empresa

- **API da equipe:** `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`
- **Rotas:** `/empresas` (listagem), `/empresas/[slug]` (perfil público com abas acessíveis) e `/empresas/[slug]/editar` (edição restrita).
- **Decisão técnica:** Removi o link de edição da página pública `/empresas/[slug]` para mantê-la estática (`●`) e igual para todos os visitantes, concentrando a edição no `/painel` e validando `podeEditarEmpresa` em três camadas (`proxy.ts`, página e Server Action antes do Zod).
- **O que quebrou no caminho:** No Next.js 16, o `matcher` do `proxy.ts` exige que todos os caminhos comecem exatamente com `/` e os `params` dinâmicos precisam de `await` antes de ler o `slug`.

## 🔄 Cache e Atualização dos Dados (Frente 4)

- As vagas são buscadas externamente via `lib/api.ts` com `revalidate: 60` (ISR).
- **No pior caso, uma vaga nova leva até 60 segundos para aparecer no site publicado** após ser adicionada na fonte de dados (o próximo acesso depois desse intervalo dispara a revalidação em segundo plano).

## 🎨 O design do projeto

Todas as cores do projeto são definidas como tokens semânticos no `@theme` do `app/globals.css` (Tailwind CSS 4), adaptando-se automaticamente ao tema claro e escuro do sistema (`prefers-color-scheme`) sem JavaScript nem classes fixas de paleta:

| Token                    | Para que serve                                        | Tema Claro | Tema Escuro |
| :----------------------- | :---------------------------------------------------- | :--------: | :---------: |
| `--color-fundo`          | Fundo principal da página                             | `#ffffff`  | `#09090b`   |
| `--color-superficie`     | Cartões, painéis laterais e blocos destacados         | `#f4f4f5`  | `#18181b`   |
| `--color-borda`          | Divisórias e bordas sutis de cartões                  | `#e4e4e7`  | `#27272a`   |
| `--color-borda-campo`    | Bordas de inputs, chips e botões secundários (>= 3:1) | `#71717a`  | `#71717a`   |
| `--color-principal`      | Títulos, textos principais e fundo de controles ativos| `#18181b`  | `#fafafa`   |
| `--color-suave`          | Subtítulos, contagens e metadados secundários         | `#52525b`  | `#a1a1aa`   |
| `--color-sucesso`        | Texto do selo de iniciante e mensagens positivas      | `#166534`  | `#bbf7d0`   |
| `--color-sucesso-fundo`  | Fundo do selo de iniciante e avisos de confirmação    | `#dcfce7`  | `#14532d`   |
| `--color-erro`           | Mensagens de erro de validação e ações destrutivas    | `#be123c`  | `#fda4af`   |
| `--color-foco`           | Anel de foco visível na navegação por teclado         | `#6d28d9`  | `#a78bfa`   |
