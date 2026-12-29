import { useId, type ReactNode } from "react";

const TEETH = 20;

/** Контур зубчастого значка в квадраті 100 × 100: зубці є дугами між точками на колі. */
const outline = (() => {
  const point = (index: number) => {
    const angle = (index / TEETH) * 2 * Math.PI;
    return `${(50 + 43 * Math.cos(angle)).toFixed(2)} ${(50 + 43 * Math.sin(angle)).toFixed(2)}`;
  };
  const arcs = Array.from({ length: TEETH }, (_, index) => `A6.8 6.8 0 0 1 ${point(index + 1)}`);
  return `M${point(0)}${arcs.join("")}Z`;
})();

/** Зубчастий значок. className задає розмір, розмір тексту й position (relative або absolute). */
export function Badge({ className, children }: { className: string; children: ReactNode }) {
  const gradientId = useId();

  return (
    <div className={`flex items-center justify-center text-center font-medium ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-coffee-500)" />
          <stop offset="1" stopColor="var(--color-coffee-700)" />
        </linearGradient>
        <path d={outline} fill={`url(#${gradientId})`} />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Значок «WE HAVE» у два рядки: переваги, We make delicious, Contacts. */
export function WeHaveBadge({ className }: { className: string }) {
  return (
    <Badge className={`leading-[0.865] ${className}`}>
      <span className="block">WE</span> <span className="block">HAVE</span>
    </Badge>
  );
}
