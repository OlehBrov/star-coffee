import { Navigation } from "./navigation";

export function Header() {
  return (
    // Лежить поверх hero, який лишає для неї місце вгорі.
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-[1512px] items-center justify-between px-6 pt-[34px] pb-[18px] lg:justify-start lg:gap-[79px] lg:px-16 lg:pt-12 xl:px-[130px]">
        <p className="shrink-0 text-[22px] leading-[1.095] font-extrabold tracking-[-0.03em] text-accent-gradient lg:text-[37.6px]">
          Star Coffee
        </p>
        <Navigation />
      </div>
    </header>
  );
}
