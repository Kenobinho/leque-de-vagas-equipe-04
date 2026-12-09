import { z } from "zod";

export const EsquemaDaVaga = z.object({
  titulo: z.string().min(5, "O título precisa de pelo menos 5 letras."),
  area: z.string().min(1, "Diga a área."),
  senioridade: z.string().min(1, "Diga a senioridade."),
  local: z.string().min(1, "Diga onde é."),
  descricao: z.string().min(80, "Descreva a vaga em pelo menos 80 caracteres."),
  aceitaIniciante: z
    .literal("on")
    .optional()
    .transform((v) => v === "on"),
});

export const EsquemaDoLogin = z.object({
  email: z.email("Esse e-mail não parece válido."),
  senha: z.string("Digite a senha.").min(1, "Digite a senha."),
});

export const EsquemaDeArquivar = z.object({
  id: z.string().min(1),
});


export const EsquemaDaCandidatura = z.object({
  nome: z.string().trim().min(1, "O nome é obrigatório."),

  email: z
    .email("Informe um e-mail válido."),

  habilidades: z
    .array(
      z.string().trim().min(1, "A habilidade não pode ficar vazia.")
    )
    .min(1, "Adicione pelo menos uma habilidade.")
    .max(20, "Você pode adicionar até 20 habilidades."),
});

export const EsquemaDeCadastro = z
  .object({
    nome: z
      .string()
      .trim()
      .min(3, "O nome precisa ter pelo menos 3 caracteres.")
      .max(80, "O nome pode ter no máximo 80 caracteres."),

    email: z
      .email("Informe um e-mail válido."),

    senha: z
      .string()
      .min(8, "A senha precisa ter pelo menos 8 caracteres.")
      .max(72, "A senha pode ter no máximo 72 caracteres."),

    confirmarSenha: z
      .string()
      .min(1, "Confirme sua senha."),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não são iguais.",
    path: ["confirmarSenha"],
  });
