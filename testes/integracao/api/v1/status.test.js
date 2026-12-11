import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com o estado da aplicação e do banco de dados", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);

    expect(corpo.dependencies.database.version).toBe("19.0");
    expect(corpo.dependencies.database.max_connections).toBe(100);
    // A única conexão aberta é a da própria consulta.
    expect(corpo.dependencies.database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem expect", () => {
  test("acessa a rota sem verificar nada (sem expect de propósito)", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
