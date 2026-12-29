/** Заголовок секції у два рядки, другий кольоровий. Розмір на мобільному й ширину задає className. */
export function SectionHeading({
  id,
  firstLine,
  accentLine,
  className,
}: {
  id: string;
  firstLine: string;
  accentLine: string;
  className: string;
}) {
  return (
    <h2
      id={id}
      className={`leading-[1.095] font-extrabold tracking-[-0.03em] lg:text-[80px] ${className}`}
    >
      <span className="block whitespace-nowrap">{firstLine}</span>{" "}
      <span className="block text-accent-gradient">{accentLine}</span>
    </h2>
  );
}
