import { config } from "dotenv";

// Той самий порядок, що й у Next.js: змінні процесу, .env.local, .env.
config({ path: [".env.local", ".env"], quiet: true });
