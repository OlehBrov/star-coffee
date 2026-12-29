import "./load-env";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  // Міграціям потрібне пряме з'єднання, без пулу.
  datasource: { url: process.env.DATABASE_URL_UNPOOLED ?? "" },
});
