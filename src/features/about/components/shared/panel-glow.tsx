export function PanelGlow() {
  return (
    <span aria-hidden className="panel-glow pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <span className="panel-core absolute inset-x-[12%] bottom-0 h-7" />
    </span>
  );
}
