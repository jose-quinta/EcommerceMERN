import { defineConfig } from "vitest/config";
import { resolve } from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.ts", "src/tests/**/*.ts"],
    exclude: ["node_modules"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: ["src/**/*.ts"],
      exclude: ["node_modules", "**/*.test.ts"],
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      ".js": ".ts",
    },
  },
});