import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForDatabase = globalThis as { database?: PrismaClient };

/** Один клієнт на процес: у режимі розробки модулі перезавантажуються, а з'єднання лишаються. */
export function getDatabase(): PrismaClient {
  if (!globalForDatabase.database) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not set");
    }
    globalForDatabase.database = new PrismaClient({
      adapter: new PrismaPg({
        connectionString,
        // Без обмежень pg чекає вічно. Першого вистачає, щоб прокинулася база Neon.
        connectionTimeoutMillis: 10_000,
        query_timeout: 5_000,
      }),
    });
  }
  return globalForDatabase.database;
}
