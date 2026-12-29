// Записи каталогу для тестів. Id завжди починається з «test-»: у спільній базі прибираємо лише такі.

/** Спільна (pg) або локальна (PGlite) база: обидві мають такий метод. */
type Database = { query: (sql: string, values?: unknown[]) => Promise<unknown> };

type TestEvent = {
  /** Без префікса «test-»: його додає помічник. */
  id: string;
  name: string;
  description?: string;
  imagePath?: string;
  imageAlt?: string;
  /** Типово записи йдуть у порядку масиву, після записів сайту. */
  displayOrder?: number;
};

type TestProduct = TestEvent & { price?: number; volumeMl?: number };

export function insertProducts(database: Database, products: TestProduct[]) {
  return insert(database, "Product", products, {
    description: "Milky",
    price: 450,
    volumeMl: 300,
    imagePath: "/images/products/cup-kraft.webp",
    imageAlt: "Latte in a kraft cup",
  });
}

export function insertEvents(database: Database, events: TestEvent[]) {
  return insert(database, "Event", events, {
    description: "Try it",
    imagePath: "/images/events/kitchen-tour.jpg",
    imageAlt: "Tasting",
  });
}

/** Записи «Test Product 1», «Test Product 2» тощо. */
export function numbered(kind: "Product" | "Event", count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    name: `Test ${kind} ${index + 1}`,
  }));
}

export async function removeTestRecords(database: Database) {
  await database.query(`DELETE FROM "Product" WHERE id LIKE 'test-%'`);
  await database.query(`DELETE FROM "Event" WHERE id LIKE 'test-%'`);
}

function insert(
  database: Database,
  table: "Product" | "Event",
  records: TestEvent[],
  defaults: object,
) {
  const rows = records.map((record, index) => ({
    displayOrder: 1001 + index,
    ...defaults,
    ...record,
    id: `test-${record.id}`,
  }));
  return database.query(
    `INSERT INTO "${table}" SELECT * FROM jsonb_populate_recordset(NULL::"${table}", $1::jsonb)`,
    [JSON.stringify(rows)],
  );
}
