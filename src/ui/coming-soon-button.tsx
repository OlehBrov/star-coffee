import { useId, type ReactNode } from "react";

/** Кнопка дії, якої ще немає, з підписом «Coming soon». Розмір і відступи задає className. */
export function ComingSoonButton({
  className,
  captionClassName = "",
  children,
}: {
  className: string;
  captionClassName?: string;
  children: ReactNode;
}) {
  const captionId = useId();

  return (
    <>
      {/* aria-disabled замість disabled: кнопка лишається у порядку Tab і оголошує свій стан. */}
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={captionId}
        className={`shrink-0 cursor-not-allowed rounded-full bg-linear-to-r from-coffee-500 to-coffee-700 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 ${className}`}
      >
        {children}
      </button>
      <p id={captionId} className={`mt-1 text-sm text-gray-200 ${captionClassName}`}>
        Coming soon
      </p>
    </>
  );
}
