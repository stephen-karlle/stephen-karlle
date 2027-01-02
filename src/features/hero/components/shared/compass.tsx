export function Compass() {
  return (
    <div aria-hidden className="compass pointer-events-none absolute left-1/2 h-[1500px] w-[1500px] -translate-x-1/2 nav:h-[2300px] nav:w-[2300px]">
      <svg viewBox="0 0 3140 3140" fill="none" className="h-full w-full animate-spin-slow motion-reduce:animate-none">
        <circle cx={1570} cy={1570} r={1330} stroke="var(--color-brand-300)" strokeWidth={4} strokeDasharray="1 20" />
        <circle cx={1570} cy={1570} r={1365} stroke="var(--color-brand-300)" strokeWidth={2.5} />
        <circle cx={1570} cy={1570} r={1460} stroke="white" strokeWidth={80} strokeDasharray="2 100" />
        <circle cx={1570} cy={1570} r={1460} stroke="var(--color-brand-400)" strokeWidth={30} strokeDasharray="1.5 10" />
      </svg>
    </div>
  );
}
