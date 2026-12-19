import { describe, expect, it } from "vitest";
import { demoAgendamentos, demoAIInsights } from "./demo-seed";

describe("Demonstração consistente", () => {
  it("não repete cliente, profissional, dia e horário", () => {
    const keys = demoAgendamentos.map((a) => JSON.stringify([a.cliente_nome, a.profissional_nome, a.data, a.hora]));
    expect(new Set(keys).size).toBe(keys.length);
  });
  it("conta os nomes efetivamente listados em cada oportunidade", () => {
    for (const insight of demoAIInsights) {
      if (insight.clientes_amostra) {
        expect(insight.quantidade).toBe(insight.clientes_amostra.length);
        expect(new Set(insight.clientes_amostra).size).toBe(insight.quantidade);
      }
    }
  });
});
