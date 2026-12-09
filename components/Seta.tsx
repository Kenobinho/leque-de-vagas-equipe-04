export default function Seta({ children = "→" }: { children?: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-[5px] motion-safe:group-focus-visible:translate-x-[5px] motion-safe:group-has-[:focus-visible]:translate-x-[5px]"
    >
      {children}
    </span>
  );
}
