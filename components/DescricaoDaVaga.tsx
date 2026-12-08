"use client";

import { useId, useState } from "react";
import Botao from "@/components/ui/Botao";

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  const precisaCortar = texto.length > 180;

  const textoVisivel =
    !precisaCortar || aberta ? texto : texto.substring(0, 180) + "…";

  return (
    <div className="space-y-3">
      <p id={id} className="leading-relaxed">
        {textoVisivel}
      </p>
      {precisaCortar && (
        <Botao
          variante="secundario"
          onClick={() => setAberta(!aberta)}
          aria-expanded={aberta}
          aria-controls={id}
          className="group"
        >
          {aberta ? "Ver menos" : "Ver mais"}
          <span
            aria-hidden="true"
            className="inline-block text-xs transition-transform group-aria-expanded:rotate-180"
          >
            ▼
          </span>
        </Botao>
      )}
    </div>
  );
}