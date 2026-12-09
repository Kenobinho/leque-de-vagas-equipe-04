export const ENTRAR = "motion-safe:animate-entrar";

export const LISTA_ENTRADA =
  "[&>li]:motion-safe:animate-entrar-lista " +
  "[&>li:nth-child(2)]:[animation-delay:45ms] [&>li:nth-child(3)]:[animation-delay:90ms] " +
  "[&>li:nth-child(4)]:[animation-delay:135ms] [&>li:nth-child(5)]:[animation-delay:180ms] " +
  "[&>li:nth-child(6)]:[animation-delay:225ms] [&>li:nth-child(7)]:[animation-delay:270ms] " +
  "[&>li:nth-child(8)]:[animation-delay:315ms] [&>li:nth-child(n+9)]:[animation-delay:360ms]";

export const REVELAR =
  "motion-safe:supports-[animation-timeline:view()]:animate-revelar " +
  "motion-safe:supports-[animation-timeline:view()]:[animation-timeline:view()] " +
  "motion-safe:supports-[animation-timeline:view()]:[animation-range:entry_0%_entry_40%]";

export const SOMBRA_AO_ROLAR =
  "motion-safe:supports-[animation-timeline:scroll()]:animate-sombra " +
  "motion-safe:supports-[animation-timeline:scroll()]:[animation-timeline:scroll()] " +
  "motion-safe:supports-[animation-timeline:scroll()]:[animation-range:0_90px]";
