export function LiveDot() {
  return (
    <span aria-hidden className="relative grid size-4 shrink-0 place-items-center">
      <span className="ping absolute size-2.5 rounded-full border border-live" />
      <span className="size-1.5 rounded-full bg-live" />
    </span>
  );
}
