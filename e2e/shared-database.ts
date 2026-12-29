import { Client } from "pg";
import { removeTestRecords } from "./catalog-records";
import { test as base, expect } from "./local-app";

// База star_coffee спільна із сайтом: тести додають записи з id «test-…» і видаляють лише їх.

type SharedFixtures = {
  /** З'єднання зі спільною базою. Записи «test-…» прибираються до й після тесту. */
  sharedDatabase: Client;
};

export const test = base.extend<SharedFixtures>({
  sharedDatabase: async ({}, use) => {
    const database = new Client({ connectionString: process.env.DATABASE_URL_UNPOOLED });
    await database.connect();
    try {
      // Прибирає залишки, якщо попередній запуск перервали.
      await removeTestRecords(database);
      await use(database);
      await removeTestRecords(database);
    } finally {
      await database.end();
    }
  },
});

export { expect };
