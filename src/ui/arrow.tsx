import type { ReactNode } from "react";

/** Спільний вигляд стрілок: кнопки каруселі й посилання «вгору». */
export const arrowFrame =
  "flex size-14 shrink-0 items-center justify-center rounded-[14px] border-[1.5px] border-coffee-500 text-coffee-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 lg:size-[84px] lg:rounded-[20px]";

/** Стрілка всередині рамки: контур у квадраті 24 × 24. */
export function ArrowIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] lg:size-9"
    >
      {children}
    </svg>
  );
}
