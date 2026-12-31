/**
 * Desert Rebels brand artwork, served from public/brand. Each asset has a dark version (for light
 * backgrounds) and a "-light" cream version (for dark backgrounds).
 */

/** The cactus-and-scorpion-tail mark on its own. */
export function LogoMark({ className = "h-9 w-auto", title, light = false }: { className?: string; title?: string; light?: boolean }) {
  return <img src={`/brand/mark${light ? "-light" : ""}.png`} alt={title ?? ""} width={341} height={480} className={className} />;
}

/** Mark beside the wordmark, for horizontal spaces such as the header. */
export function Logo({ className = "", markClassName = "h-9 w-auto", wordClassName = "h-5 w-auto" }: { className?: string; markClassName?: string; wordClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} />
      <img src="/brand/wordmark.png" alt="" width={672} height={200} className={wordClassName} />
    </span>
  );
}

/** The full stacked lockup, including "Menswear". */
export function LogoFull({ className = "h-40 w-auto", light = false }: { className?: string; light?: boolean }) {
  return <img src={`/brand/logo${light ? "-light" : ""}.png`} alt="Desert Rebels Menswear" width={592} height={640} className={className} />;
}
