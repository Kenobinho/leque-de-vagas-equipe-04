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
      className="relative shrink-0 rounded-md px-3 py-2.5 text-sm font-semibold text-suave transition-colors hover:text-principal aria-[current=page]:bg-fundo aria-[current=page]:text-marca after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-marca after:transition-transform after:duration-200 hover:after:scale-x-100 motion-reduce:after:transition-none"
    >
      {children}
    </Link>
  );
}