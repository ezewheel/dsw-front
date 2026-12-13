import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ command, mode }) => {
  if (command === "build" && !loadEnv(mode, process.cwd()).VITE_API_URL) {
    throw new Error("Falta la variable de entorno VITE_API_URL");
  }

  return {
    plugins: [react()],
    test: {
      environment: "jsdom",
      include: ["src/**/*.test.tsx"],
    },
  };
});
