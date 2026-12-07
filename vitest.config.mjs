import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["testes/**/*.test.js"],
    // Sobe o servidor de produção (next start) antes dos testes e o desliga
    // ao final, mesmo que algum teste falhe.
    globalSetup: ["testes/servidor.js"],
    testTimeout: 15_000,
  },
});
