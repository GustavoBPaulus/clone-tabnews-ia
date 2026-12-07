import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra que o site está em construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    // Procura o texto no título principal da página, e não em qualquer
    // lugar do HTML: o <title> da aba também contém "Em construção".
    expect(html).toMatch(/<h1[^>]*>[^<]*Em construção[^<]*<\/h1>/);
  });
});

describe("GET em um endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
