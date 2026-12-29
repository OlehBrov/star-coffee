import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer, connect, type AddressInfo, type Server, type Socket } from "node:net";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { test as base, expect } from "@playwright/test";

// Порожній, повільний і недоступний каталог: ті самі файли збірки на іншому порту, з локальною
// базою замість спільної. Спільної бази ці помічники не торкаються.

const root = new URL("../", import.meta.url);
const migration = new URL("prisma/migrations/20261229000000_create_catalog/migration.sql", root);

type Cleanup = () => Promise<unknown>;

type LocalDatabase = {
  url: string;
  /** Виконує одну команду SQL у локальній базі. */
  query: (sql: string, values?: unknown[]) => Promise<unknown>;
};

type SlowDatabase = {
  url: string;
  /** Пропускає затримані з'єднання; доти база мовчить. */
  release: () => void;
  /** Знову замовкає: відкриті з'єднання лишаються, але запити до бази вже не доходять. */
  hold: () => void;
};

type LocalFixtures = {
  /** Нова база в пам'яті зі схемою застосунку, без записів. */
  startDatabase: () => Promise<LocalDatabase>;
  /** База, яка приймає з'єднання, але не відповідає до виклику release. */
  startSlowDatabase: (target: LocalDatabase) => Promise<SlowDatabase>;
  /** Адреса бази, якої немає: порт закритий. */
  unavailableDatabaseUrl: string;
  /** Запускає зібраний застосунок з указаною базою й повертає його адресу. */
  startApp: (databaseUrl: string) => Promise<string>;
};

const databaseUrl = (port: number) =>
  `postgresql://postgres:postgres@127.0.0.1:${port}/postgres?sslmode=disable`;

async function listen(server: Server): Promise<number> {
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  return (server.address() as AddressInfo).port;
}

async function findClosedPort(): Promise<number> {
  const server = createServer();
  const port = await listen(server);
  await new Promise((resolve) => server.close(resolve));
  return port;
}

async function startDatabase(cleanups: Cleanup[]): Promise<LocalDatabase> {
  const db = await PGlite.create();
  cleanups.push(() => db.close());
  await db.exec(await readFile(migration, "utf8"));

  const port = await findClosedPort();
  // Застосунок відкриває по з'єднанню на запит, а типово сервер приймає лише одне.
  const server = new PGLiteSocketServer({ db, port, host: "127.0.0.1", maxConnections: 20 });
  await server.start();
  cleanups.push(() => server.stop());
  return { url: databaseUrl(port), query: (sql, values) => db.query(sql, values) };
}

async function startSlowDatabase(
  cleanups: Cleanup[],
  target: LocalDatabase,
): Promise<SlowDatabase> {
  const targetPort = Number(new URL(target.url).port);
  const sockets = new Set<Socket>();
  const waiting = new Set<Socket>();
  const forwarded = new Set<Socket>();
  let released = false;

  function track(socket: Socket) {
    sockets.add(socket);
    socket.on("error", () => socket.destroy());
    socket.on("close", () => {
      sockets.delete(socket);
      waiting.delete(socket);
      forwarded.delete(socket);
    });
  }

  function forward(socket: Socket) {
    const upstream = connect(targetPort, "127.0.0.1");
    track(upstream);
    socket.on("close", () => upstream.destroy());
    upstream.on("close", () => socket.destroy());
    socket.pipe(upstream).pipe(socket);
    forwarded.add(socket);
  }

  const server = createServer((socket) => {
    track(socket);
    if (released) forward(socket);
    else waiting.add(socket);
  });
  const port = await listen(server);
  cleanups.push(async () => {
    for (const socket of sockets) socket.destroy();
    await new Promise((resolve) => server.close(resolve));
  });

  return {
    url: databaseUrl(port),
    release() {
      released = true;
      for (const socket of waiting) forward(socket);
      waiting.clear();
    },
    hold() {
      released = false;
      for (const socket of forwarded) socket.unpipe();
    },
  };
}

async function startApp(cleanups: Cleanup[], url: string): Promise<string> {
  const port = await findClosedPort();
  // Без npm і оболонки: інакше на Windows зупинилася б лише оболонка, а сервер лишився б.
  const app = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
    {
      cwd: fileURLToPath(root),
      env: { ...process.env, DATABASE_URL: url, DATABASE_URL_UNPOOLED: url },
      stdio: "ignore",
    },
  );
  const exited = new Promise((resolve) => app.once("close", resolve));
  const kill = () => app.kill();
  process.once("exit", kill);
  cleanups.push(async () => {
    process.off("exit", kill);
    app.kill();
    await exited;
  });

  // Статичний файл, а не сторінка: готовність сервера не залежить від бази.
  const baseUrl = `http://localhost:${port}`;
  await expect
    .poll(
      () =>
        fetch(`${baseUrl}/images/hero/cup.webp`).then(
          (response) => response.ok,
          () => false,
        ),
      { timeout: 20_000 },
    )
    .toBe(true);
  return baseUrl;
}

export const test = base.extend<LocalFixtures & { cleanups: Cleanup[] }>({
  cleanups: async ({}, use) => {
    const cleanups: Cleanup[] = [];
    await use(cleanups);
    // У зворотному порядку: спершу застосунок, потім його база.
    for (const cleanup of cleanups.reverse()) await cleanup();
  },
  startDatabase: async ({ cleanups }, use) => use(() => startDatabase(cleanups)),
  startSlowDatabase: async ({ cleanups }, use) =>
    use((target) => startSlowDatabase(cleanups, target)),
  unavailableDatabaseUrl: async ({}, use) => use(databaseUrl(await findClosedPort())),
  startApp: async ({ cleanups }, use) => use((url) => startApp(cleanups, url)),
});

export { expect };
