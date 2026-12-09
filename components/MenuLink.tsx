"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface MenuLinkProps {
  href: string;
  children: ReactNode;
}

export default function MenuLink({ href, children }: MenuLinkProps) {
  const caminho = usePathname();
  const ativo = caminho === href;

  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className="rounded-md px-1.5 sm:px-3 py-2 text-sm font-semibold text-suave transition-colors hover:text-principal aria-[current=page]:bg-fundo aria-[current=page]:text-marca"
    >
      {children}
    </Link>
  );
}