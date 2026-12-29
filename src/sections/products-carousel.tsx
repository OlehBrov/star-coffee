"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { ArrowIcon, arrowFrame } from "@/ui/arrow";

/** Список карток Product, який гортається свайпом, кнопками й з клавіатури. Картки рендерить сервер. */
export function ProductsCarousel({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null);
  // До першого виміру вважаємо, що гортати нічого.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  // Куди список їде зараз; null, коли він стоїть.
  const targetRef = useRef<number | null>(null);
  // Елемент списку, що отримав фокус, доки ми не переконалися, що його видно.
  const focusedRef = useRef<HTMLElement | null>(null);
  const settledTimerRef = useRef<number | undefined>(undefined);

  function updateEdges() {
    const list = listRef.current;
    if (!list) return;
    // Допуск 1 px: за масштабу сторінки scrollLeft буває дробовим.
    setAtStart(list.scrollLeft <= 1);
    setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
  }

  function handleScroll() {
    updateEdges();
    waitUntilSettled();
  }

  function waitUntilSettled() {
    // Подію scrollend підтримують не всі браузери, тож кінець руху визначає пауза в подіях scroll.
    window.clearTimeout(settledTimerRef.current);
    settledTimerRef.current = window.setTimeout(() => {
      targetRef.current = null;
      showFocused();
    }, 150);
  }

  /** Chromium інколи губить прокрутку до фокуса, якщо Tab натиснуто наприкінці попередньої. */
  function showFocused() {
    const list = listRef.current;
    const focused = focusedRef.current;
    focusedRef.current = null;
    const card = focused?.closest("li");
    if (!list || !card || document.activeElement !== focused) return;
    const view = list.getBoundingClientRect();
    const { left, right } = focused!.getBoundingClientRect();
    if (left < view.left) list.scrollBy({ left: card.getBoundingClientRect().left - view.left });
    if (right > view.right) list.scrollBy({ left: card.getBoundingClientRect().right - view.right });
  }

  function handleFocus(event: FocusEvent<HTMLElement>) {
    // Фокус із клавіатури сам прокручує список до картки.
    letGuestScroll();
    focusedRef.current = event.target;
    waitUntilSettled();
  }

  /** Далі список рухає сам Guest, тож наступне натискання рахує від поточного місця. */
  function letGuestScroll() {
    targetRef.current = null;
    focusedRef.current = null;
  }

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // Перший виклик надходить одразу після observe.
    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    return () => {
      observer.disconnect();
      window.clearTimeout(settledTimerRef.current);
    };
  }, []);

  /** Зсуває список на одну картку. Плавність задає CSS, тож вона зважає на системне налаштування. */
  function move(direction: -1 | 1) {
    const list = listRef.current;
    const [first, second] = list?.children ?? [];
    if (!list || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    // Під час руху рахуємо від його цілі, а не від поточного місця: інакше швидкі натискання губляться.
    const from = targetRef.current ?? list.scrollLeft;
    const end = list.scrollWidth - list.clientWidth;
    const target = Math.min(Math.max(from + direction * step, 0), end);
    targetRef.current = target;
    focusedRef.current = null;
    list.scrollTo({ left: target });
  }

  const everythingFits = atStart && atEnd;

  return (
    <div className="mt-10 flex items-center gap-6 lg:mt-[63px] lg:gap-[54px]">
      {/* На 1512 px видно рівно три картки, на 428 px одну й край сусідньої. */}
      <ul
        ref={listRef}
        aria-labelledby="products-heading"
        onScroll={handleScroll}
        onPointerDown={letGuestScroll}
        onFocus={handleFocus}
        // Вертикальне колесо гортає сторінку, а не список.
        onWheel={(event) => {
          if (event.deltaX !== 0) letGuestScroll();
        }}
        className="-ml-6 flex min-w-0 flex-1 snap-x snap-mandatory scroll-px-6 gap-9 overflow-x-auto px-6 [scrollbar-width:none] *:snap-start motion-safe:scroll-smooth max-sm:max-w-[281px] lg:-ml-1.5 lg:max-w-[939px] lg:scroll-px-0 lg:gap-[54px] lg:px-0"
      >
        {children}
      </ul>

      {/* invisible, а не hidden: місце збережене, тож поява кнопок не зсуває картки. */}
      <div
        className={`flex shrink-0 flex-col gap-4 lg:flex-row lg:gap-5 ${everythingFits ? "invisible" : ""}`}
      >
        <ArrowButton label="Previous Products" unavailable={atStart} onClick={() => move(-1)}>
          <path d="M20 12H4m7-7-7 7 7 7" />
        </ArrowButton>
        <ArrowButton label="Next Products" unavailable={atEnd} onClick={() => move(1)}>
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </ArrowButton>
      </div>
    </div>
  );
}

function ArrowButton({
  label,
  unavailable,
  onClick,
  children,
}: {
  label: string;
  unavailable: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    // aria-disabled замість disabled: фокус не губиться, коли список дійшов до краю.
    <button
      type="button"
      aria-label={label}
      aria-disabled={unavailable}
      onClick={unavailable ? undefined : onClick}
      className={`${arrowFrame} not-aria-disabled:hover:border-coffee-400 aria-disabled:cursor-not-allowed aria-disabled:border-coffee-700 aria-disabled:text-coffee-600`}
    >
      <ArrowIcon>{children}</ArrowIcon>
    </button>
  );
}
