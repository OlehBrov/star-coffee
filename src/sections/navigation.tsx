"use client";

import { useEffect, useId, useRef, useState } from "react";

const links = [
  { name: "Home", href: "#top" },
  { name: "Select", href: "#products" },
  { name: "Shop", href: "#products" },
];

/** Навігація шапки: на desktop рядок посилань, на мобільному панель за «бургером». */
export function Navigation() {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navigationId = useId();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      {/* Від'ємні відступи збільшують зону натискання, не зсуваючи лінії з місця в макеті. */}
      <button
        ref={burgerRef}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={navigationId}
        onClick={() => setOpen(!open)}
        className="-m-3 rounded-lg p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-coffee-300 lg:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 43 18"
          className="h-[18px] w-[43px] stroke-white stroke-[2.2]"
        >
          <path d="M0 1.1h43M0 9h43M0 16.9h43" />
        </svg>
      </button>

      <nav
        id={navigationId}
        aria-label="Main"
        className={`max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:bg-ink-950 max-lg:px-6 max-lg:py-3 ${open ? "" : "max-lg:hidden"}`}
      >
        <ul className="text-[19.2px] text-gray-200 lg:flex lg:gap-[94px]">
          {links.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-coffee-300 max-lg:py-3 lg:focus-visible:outline-offset-4"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
