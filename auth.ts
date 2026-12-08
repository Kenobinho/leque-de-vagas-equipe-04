import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { conferirLogin } from "@/lib/api";
import { EsquemaDoLogin } from "@/lib/esquemas";

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/entrar" },
  providers: [
    Credentials({
      credentials: { email: {}, senha: {} },
      async authorize(credenciais) {
        const analise = EsquemaDoLogin.safeParse(credenciais);
        if (!analise.success) return null;

        const pessoa = await conferirLogin(analise.data.email, analise.data.senha);
        if (!pessoa) return null;

        return { id: pessoa.id };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) return { sub: user.id };
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});