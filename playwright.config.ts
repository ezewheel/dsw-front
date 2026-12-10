import { defineConfig, devices } from "@playwright/test";

const FRONT_URL = "http://localhost:5174";
const BACK_URL = "http://localhost:3001";

export default defineConfig({
  testDir: "./e2e",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: FRONT_URL,
  },
  webServer: [
    {
      command: "pnpm build && pnpm start",
      cwd: "../dsw-back",
      url: `${BACK_URL}/interaction/reviews/latest`,
      env: {
        DB_URL: "mysql://root@localhost:3306/dsw_e2e",
        JWT_SECRET: "secreto-para-los-tests",
        NODE_ENV: "production",
        PORT: "3001",
        CORS_ORIGIN: FRONT_URL,
      },
    },
    {
      command: "pnpm dev --port 5174 --strictPort",
      url: FRONT_URL,
      env: { VITE_API_URL: BACK_URL },
    },
  ],
});
