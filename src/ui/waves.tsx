/** Декоративні хвилі: три паралельні лінії. Розмір і місце задає className. */
export function Waves({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 300"
      preserveAspectRatio="none"
      className={`absolute fill-none stroke-white stroke-[1.4] ${className}`}
    >
      {[0, 22, 44].map((offset) => (
        <path
          key={offset}
          d="M0 190C130 60 240 60 370 150S620 250 800 40"
          transform={`translate(0 ${offset})`}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
