import { unstable_rethrow } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type Props<CatalogRecord> = {
  load: () => Promise<CatalogRecord[]>;
  loadingMessage: string;
  /** Висота майбутніх карток: без неї решта сторінки зсунеться, коли вони з'являться. */
  loadingClassName?: string;
  emptyMessage: string;
  errorMessage: string;
  children: (records: CatalogRecord[]) => ReactNode;
};

/**
 * Записи каталогу або повідомлення замість них. Решта сторінки на каталог не чекає,
 * а його помилка лишається в межах своєї секції.
 */
export function FromCatalog<CatalogRecord>({
  loadingMessage,
  loadingClassName = "",
  ...content
}: Props<CatalogRecord>) {
  return (
    <Suspense
      fallback={
        <Message role="status" className={loadingClassName}>
          {loadingMessage}
        </Message>
      }
    >
      <Records {...content} />
    </Suspense>
  );
}

async function Records<CatalogRecord>({
  load,
  emptyMessage,
  errorMessage,
  children,
}: Pick<Props<CatalogRecord>, "load" | "emptyMessage" | "errorMessage" | "children">) {
  let records: CatalogRecord[];
  try {
    records = await load();
  } catch (error) {
    // Next.js має власні винятки, наприклад для рендерингу під час запиту.
    unstable_rethrow(error);
    console.error("Catalog is unavailable:", error);
    return <Message role="alert">{errorMessage}</Message>;
  }
  return records.length > 0 ? children(records) : <Message>{emptyMessage}</Message>;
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
