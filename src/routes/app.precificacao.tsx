import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Calculator, LockKeyhole, Plus, Trash2, Check, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSalao } from "@/hooks/useSalao";
import { pageHead } from "@/lib/page-head";
import { calcularPreco, podePrecificar, type PricingInput } from "@/lib/precificacao";
import { aplicarPreco } from "@/lib/precificacao.functions";
import { PageHeader } from "@/components/PageHeader";
import { UpgradeModal } from "@/components/UpgradeModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export const Route = createFileRoute("/app/precificacao")({
  head: () => pageHead("Precificação Inteligente", "Calcule custos, margem de lucro e preço ideal de seus serviços no GlowVitta."),
  component: Precificacao,
});
const reais = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const initial: PricingInput = { insumos: [], custoMensal: 0, horasMensais: 160, duracao: 60, taxa: 0, comissao: 0, margem: 30 };

function Precificacao() {
  const { salaoId } = useSalao();
  const [upgrade, setUpgrade] = useState(false);
  const { data: salao, isPending, error } = useQuery({
    queryKey: ["salao-current", salaoId], enabled: !!salaoId,
    queryFn: async () => {
      if (!salaoId) throw new Error("Selecione um salão.");
      const { data, error } = await supabase.from("salao").select("*").eq("id", salaoId).single();
      if (error) throw error;
      return data;
    },
  });
  return <div className="min-w-0">
    <PageHeader title="Precificação Inteligente" description="Custos e preços dos seus serviços" />
    {isPending ? <p className="text-muted-foreground">Carregando…</p> : error ? <p role="alert" className="text-destructive">Não foi possível verificar seu plano. Tente novamente.</p> : podePrecificar(salao?.plano) ? <Calculadora key={salaoId} salaoId={salaoId} /> : <section className="border-y py-14 text-center">
      <LockKeyhole className="mx-auto mb-4 h-9 w-9 text-primary" />
      <h2 className="text-xl font-semibold">Encontre o preço ideal para seus serviços</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">Insumos, custo da hora clínica, taxas e lucro desejado em uma única análise. Exclusivo dos planos Pro e Enterprise.</p>
      <Button className="mt-6" onClick={() => setUpgrade(true)}><Calculator className="mr-2 h-4 w-4" />Desbloquear precificação</Button>
    </section>}
    <UpgradeModal open={upgrade} onOpenChange={setUpgrade} message="A Precificação Inteligente é exclusiva dos planos Pro e Enterprise. Desbloqueie para calcular preços com base nos custos reais do seu salão." items={["Ficha de insumos e descartáveis", "Hora clínica, taxas e margem de lucro", "Preço sugerido e aplicação no catálogo"]} />
  </div>;
}

function Calculadora({ salaoId }: { salaoId: string | null }) {
  const [v, setV] = useState<PricingInput>(initial);
  const [servicoId, setServicoId] = useState("novo");
  const [nome, setNome] = useState("");
  const [confirmacao, setConfirmacao] = useState(false);
  const qc = useQueryClient();
  const apply = useServerFn(aplicarPreco);
  const { data: servicos = [], isPending, error: catalogError } = useQuery({
    queryKey: ["servicos", salaoId], enabled: !!salaoId,
    queryFn: async () => {
      if (!salaoId) return [];
      const { data, error } = await supabase.from("servico").select("*").eq("company_id", salaoId).order("nome");
      if (error) throw error;
      return data;
    },
  });
  let resultado: ReturnType<typeof calcularPreco> | undefined;
  let erro = "";
  try { resultado = calcularPreco(v); } catch (e) { erro = e instanceof Error ? e.message : "Verifique os valores."; }
  const selecionado = servicos.find(s => s.id === servicoId);
  const save = useMutation({
    mutationFn: async () => {
      if (!salaoId || !selecionado) throw new Error("Selecione um serviço cadastrado.");
      return apply({ data: { ...v, salaoId, servicoId: selecionado.id } });
    },
    onSuccess: async () => {
      await Promise.all([qc.invalidateQueries({ queryKey: ["servicos"] }), qc.invalidateQueries({ queryKey: ["public-salao"] })]);
      setConfirmacao(false); toast.success("Preço atualizado no catálogo.");
    },
    onError: e => toast.error(e.message),
  });
  function numero(key: Exclude<keyof PricingInput, "insumos">, label: string, step = "0.01") {
    return <div className="space-y-2"><Label htmlFor={key}>{label}</Label><Input id={key} type="number" min="0" step={step} value={v[key]} onChange={e => setV(prev => ({ ...prev, [key]: Number(e.target.value) }))} /></div>;
  }
  const partes = resultado ? [
    { nome: "Insumos", valor: resultado.insumos, cor: "bg-chart-1" },
    { nome: "Estrutura", valor: resultado.estrutura, cor: "bg-chart-3" },
    { nome: "Taxas e comissão", valor: resultado.taxas, cor: "bg-chart-4" },
    { nome: "Lucro", valor: resultado.lucro, cor: "bg-chart-5" },
  ] : [];
  return <>
    <div className="mb-8 grid gap-4 border-b pb-6 sm:grid-cols-2">
      <div className="space-y-2"><Label>Serviço</Label><Select value={servicoId} onValueChange={id => { setServicoId(id); const s = servicos.find(s => s.id === id); if (s) setV(prev => ({ ...prev, duracao: s.duracao_minutos })); }}>
        <SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="novo">Simular novo serviço</SelectItem>{servicos.map(s => <SelectItem key={s.id} value={s.id}>{s.nome}</SelectItem>)}</SelectContent>
      </Select>{isPending && <p className="text-xs text-muted-foreground">Carregando catálogo…</p>}{catalogError && <p role="alert" className="text-sm text-destructive">Não foi possível carregar os serviços.</p>}</div>
      {selecionado ? <div className="self-end text-sm text-muted-foreground">Preço atual <strong className="ml-2 text-foreground">{reais(Number(selecionado.valor))}</strong></div> : <div className="space-y-2"><Label htmlFor="simulacao">Nome da simulação</Label><Input id="simulacao" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex.: Limpeza de pele" /></div>}
    </div>
    <div className="grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-8">
        <section><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">01 / Insumos e descartáveis</h2><Button variant="outline" size="sm" disabled={v.insumos.length >= 100} onClick={() => setV(prev => ({ ...prev, insumos: [...prev.insumos, { nome: "", quantidade: 1, custo: 0 }] }))}><Plus className="mr-2 h-4 w-4" />Adicionar insumo</Button></div>
          {!v.insumos.length && <p className="border-y py-6 text-sm text-muted-foreground">Nenhum insumo adicionado.</p>}
          <div className="space-y-3">{v.insumos.map((i, index) => <div key={index} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_36px] items-end gap-2 border-b pb-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_36px]">
            <div className="col-span-2 space-y-1 sm:col-span-1"><Label htmlFor={`insumo-${index}`}>Insumo</Label><Input id={`insumo-${index}`} value={i.nome} maxLength={120} onChange={e => setV(prev => ({ ...prev, insumos: prev.insumos.map((item, n) => n === index ? { ...item, nome: e.target.value } : item) }))} /></div>
            {(["quantidade", "custo"] as const).map(key => <div key={key} className="space-y-1"><Label htmlFor={`${key}-${index}`}>{key === "custo" ? "Custo unit. (R$)" : "Quantidade"}</Label><Input id={`${key}-${index}`} type="number" min="0" step="0.01" value={i[key]} onChange={e => setV(prev => ({ ...prev, insumos: prev.insumos.map((item, n) => n === index ? { ...item, [key]: Number(e.target.value) } : item) }))} /></div>)}
            <Button size="icon" variant="ghost" aria-label={`Remover insumo ${index + 1}`} onClick={() => setV(prev => ({ ...prev, insumos: prev.insumos.filter((_, n) => n !== index) }))}><Trash2 className="h-4 w-4" /></Button>
          </div>)}</div>
        </section>
        <section><h2 className="mb-4 font-semibold">02 / Hora da clínica</h2><div className="grid gap-4 sm:grid-cols-2">{numero("custoMensal", "Despesas fixas mensais (R$)")}{numero("horasMensais", "Horas produtivas por mês", "1")}{numero("duracao", "Duração do serviço (min)", "1")}<div className="self-end py-2 text-sm text-muted-foreground">Custo por hora <strong className="ml-2 text-foreground">{resultado ? reais(resultado.hora) : "—"}</strong></div></div></section>
        <section><h2 className="mb-4 font-semibold">03 / Taxas e lucro desejado</h2><div className="grid gap-4 sm:grid-cols-3">{numero("taxa", "Taxas / impostos (%)")}{numero("comissao", "Comissão (%)")}{numero("margem", "Margem de lucro (%)")}</div></section>
      </div>
      <section className="min-w-0 border-t pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
        <p className="text-sm text-muted-foreground">{selecionado?.nome || nome || "Simulação"}</p><h2 className="mt-1 text-xl font-semibold">Seu preço, com clareza</h2>
        {erro && <p role="alert" className="mt-5 text-sm text-destructive">{erro}</p>}
        <div className="my-6 border-y py-6"><p className="text-sm text-muted-foreground">Preço sugerido</p><p className="mt-2 break-words text-4xl font-semibold text-primary">{resultado ? reais(resultado.sugerido) : "—"}</p></div>
        <dl className="space-y-4 text-sm">{[["Ponto de equilíbrio", resultado?.equilibrio], ["Custo por atendimento", resultado?.custo], ["Lucro líquido por atendimento", resultado?.lucro]].map(([label, valor]) => <div key={String(label)} className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">{label}</dt><dd className="font-semibold">{typeof valor === "number" ? reais(valor) : "—"}</dd></div>)}</dl>
        <h3 className="mb-3 mt-8 text-sm font-semibold">Composição do preço</h3>
        <div className="flex h-3 w-full overflow-hidden rounded-sm bg-muted">{partes.map(p => <div key={p.nome} className={p.cor} style={{ width: `${resultado && resultado.sugerido > 0 ? p.valor / resultado.sugerido * 100 : 0}%` }} />)}</div>
        <ul className="mt-4 space-y-3 text-sm">{partes.map(p => <li key={p.nome} className="flex justify-between gap-2"><span className="flex items-center gap-2 text-muted-foreground"><span className={`h-2 w-2 shrink-0 rounded-full ${p.cor}`} />{p.nome}</span><span>{reais(p.valor)}</span></li>)}</ul>
        <Button className="mt-8 h-auto min-h-10 w-full whitespace-normal" disabled={!resultado || !selecionado || resultado.sugerido <= 0} onClick={() => setConfirmacao(true)}><Check className="mr-2 h-4 w-4 shrink-0" />Aplicar preço no catálogo<ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Button>
      </section>
    </div>
    <Dialog open={confirmacao} onOpenChange={setConfirmacao}><DialogContent><DialogHeader><DialogTitle>Atualizar preço do serviço?</DialogTitle><DialogDescription>{selecionado?.nome}: de {reais(Number(selecionado?.valor ?? 0))} para {reais(resultado?.sugerido ?? 0)}. Novos agendamentos usarão esse preço; atendimentos já registrados não serão alterados.</DialogDescription></DialogHeader><Button disabled={save.isPending} onClick={() => save.mutate()}>{save.isPending ? "Salvando…" : "Confirmar atualização"}</Button></DialogContent></Dialog>
  </>;
}