type Stop = readonly [offset: number, color: string, opacity?: number];

export function Stops({ of }: { of: readonly Stop[] }) {
  return of.map(([offset, color, opacity]) => <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />);
}
