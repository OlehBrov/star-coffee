import { defineConfig, devices } from "@playwright/test";
import { getTestDatabaseUrl } from "./e2e/test-database";

const PORT = 4173;
const testDatabaseUrl = getTestDatabaseUrl();

export default defineConfig({
  testDir: "./e2e",
  // Усі тести змінюють одну тестову базу, тому виконуються по черзі.
  workers: 1,
  fullyParallel: false,
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1512, height: 982 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], viewport: { width: 428, height: 926 } },
    },
  ],
  webServer: {
    // Міграція йде першою: Playwright чекає на відповідь сторінки, а їй потрібні таблиці.
    command: `npm run db:migrate && npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 180_000,
    // Чужий сервер на цьому порту міг би працювати з робочою базою.
    reuseExistingServer: false,
    env: { DATABASE_URL: testDatabaseUrl, DATABASE_URL_UNPOOLED: testDatabaseUrl },
  },
});
