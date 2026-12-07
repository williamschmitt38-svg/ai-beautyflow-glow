export type Insumo = { nome: string; quantidade: number; custo: number };
export type PricingInput = { insumos: Insumo[]; custoMensal: number; horasMensais: number; duracao: number; taxa: number; comissao: number; margem: number };
export function podePrecificar(plano: string | null | undefined) {
  return plano === "pro" || plano === "enterprise";
}
export function calcularPreco(v: PricingInput) {
  const numeros = [v.custoMensal, v.horasMensais, v.duracao, v.taxa, v.comissao, v.margem, ...v.insumos.flatMap(i => [i.quantidade, i.custo])];
  if (numeros.some(n => !Number.isFinite(n) || n < 0)) throw new Error("Informe valores válidos e não negativos.");
  if (v.horasMensais <= 0 || v.duracao <= 0) throw new Error("Horas mensais e duração devem ser maiores que zero.");
  const descontos = (v.taxa + v.comissao) / 100;
  const margem = v.margem / 100;
  if (descontos + margem >= 1) throw new Error("Taxas, comissão e margem devem somar menos de 100%.");
  const insumos = v.insumos.reduce((s, i) => s + i.quantidade * i.custo, 0);
  const hora = v.custoMensal / v.horasMensais;
  const estrutura = hora * v.duracao / 60;
  const custo = insumos + estrutura;
  const equilibrio = custo / (1 - descontos);
  const sugerido = Math.ceil(custo / (1 - descontos - margem) * 100) / 100;
  const taxas = sugerido * descontos;
  return { insumos, hora, estrutura, custo, equilibrio, sugerido, taxas, lucro: sugerido - custo - taxas };
}