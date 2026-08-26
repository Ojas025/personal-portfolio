import { defineConfig } from "vitest/config";
import path from "path";

// WHY: resolves the same "@/..." alias tsconfig.json uses so tests import app code identically.
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
