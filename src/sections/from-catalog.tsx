import { unstable_rethrow } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type Props<Item> = {
  load: () => Promise<Item[]>;
  loadingMessage: string;
  /** Висота майбутніх карток: без неї решта сторінки зсунеться, коли вони з'являться. */
  loadingClassName?: string;
  emptyMessage: string;
  errorMessage: string;
  children: (items: Item[]) => ReactNode;
};

/**
 * Записи каталогу або повідомлення замість них. Решта сторінки на каталог не чекає,
 * а його помилка лишається в межах своєї секції.
 */
export function FromCatalog<Item>({
  loadingMessage,
  loadingClassName = "",
  ...records
}: Props<Item>) {
  return (
    <Suspense
      fallback={
        <Message role="status" className={loadingClassName}>
          {loadingMessage}
        </Message>
      }
    >
      <Records {...records} />
    </Suspense>
  );
}

async function Records<Item>({
  load,
  emptyMessage,
  errorMessage,
  children,
}: Pick<Props<Item>, "load" | "emptyMessage" | "errorMessage" | "children">) {
  let items: Item[];
  try {
    items = await load();
  } catch (error) {
    // Next.js має власні винятки, наприклад для рендерингу під час запиту.
    unstable_rethrow(error);
    console.error("Catalog is unavailable:", error);
    return <Message role="alert">{errorMessage}</Message>;
  }
  return items.length > 0 ? children(items) : <Message>{emptyMessage}</Message>;
}

function Message({
  role,
  className = "",
  children,
}: {
  role?: "alert" | "status";
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      role={role}
      className={`mt-10 text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:mt-[63px] lg:text-xl ${className}`}
    >
      {children}
    </p>
  );
}
