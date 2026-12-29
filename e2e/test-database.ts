import "../load-env";

/** Хост без суфікса пулу разом із назвою: пул і пряме з'єднання ведуть до однієї бази. */
function databaseIdentity(url: string) {
  const { hostname, port, pathname } = new URL(url);
  return `${hostname.replace("-pooler.", ".")}:${port || "5432"}${pathname}`;
}

/** Рядок підключення до тестової бази. Відмовляє, якщо база може бути робочою. */
export function getTestDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error("TEST_DATABASE_URL не задано: тестам потрібна окрема база.");
  }
  if (!new URL(url).pathname.endsWith("_test")) {
    throw new Error("Назва бази в TEST_DATABASE_URL має закінчуватися на «_test».");
  }
  for (const name of ["DATABASE_URL", "DATABASE_URL_UNPOOLED"]) {
    const working = process.env[name];
    if (working && databaseIdentity(working) === databaseIdentity(url)) {
      throw new Error(`TEST_DATABASE_URL вказує на ту саму базу, що й ${name}.`);
    }
  }
  return url;
}
