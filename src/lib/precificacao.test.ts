import { describe, it, expect } from "vitest";
import { calcularPreco, podePrecificar } from "./precificacao";
const entrada = { insumos: [{ nome: "Produto", quantidade: 2, custo: 5 }], custoMensal: 3200, horasMensais: 160, duracao: 60, taxa: 5, comissao: 15, margem: 30 };
describe("Precificação", () => {
  it("libera Pro", () => expect(podePrecificar("pro")).toBe(true));
  it("libera Enterprise", () => expect(podePrecificar("enterprise")).toBe(true));
  it("bloqueia Starter", () => expect(podePrecificar("starter")).toBe(false));
  it("não libera um plano desconhecido", () => expect(podePrecificar(undefined)).toBe(false));
  it("inclui insumos, hora clínica e percentuais sobre venda", () => {
    expect(calcularPreco(entrada)).toEqual({ insumos: 10, hora: 20, estrutura: 20, custo: 30, equilibrio: 37.5, sugerido: 60, taxas: 12, lucro: 18 });
  });
  it("recusa percentuais inviáveis", () => expect(() => calcularPreco({ ...entrada, margem: 80 })).toThrow());
  it("recusa divisão por zero", () => expect(() => calcularPreco({ ...entrada, horasMensais: 0 })).toThrow());
});