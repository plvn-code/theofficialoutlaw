/** Blackletter wordmark like the Varsity Collection print: OUTLAW over a ruled "1988". */
export function Logo({ big = false }: { big?: boolean }) {
  return (
    <span className={`logo${big ? " logo--big" : ""}`}>
      <span className="logo__word">Outlaw</span>
      <span className="logo__year">
        <i aria-hidden />
        <b>Apparel · 1988</b>
        <i aria-hidden />
      </span>
    </span>
  );
}
