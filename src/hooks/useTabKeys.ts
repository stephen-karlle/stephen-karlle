import { useRef, type KeyboardEvent } from "react";

export function useTabKeys<T extends HTMLElement>(
  count: number,
  selectedIndex: number,
  onSelect: (index: number) => void,
) {
  const listRef = useRef<T>(null);

  const handleKeyDown = (event: KeyboardEvent<T>) => {
    const next = (selectedIndex + 1) % count;
    const previous = (selectedIndex - 1 + count) % count;
    const targets: Record<string, number> = {
      ArrowRight: next,
      ArrowDown: next,
      ArrowLeft: previous,
      ArrowUp: previous,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    const index = targets[event.key];
    onSelect(index);
    listRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[index]?.focus({ preventScroll: true });
  };

  return { listRef, handleKeyDown };
}
