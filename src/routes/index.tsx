import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import {
  Sparkles, Calendar, Package, Users, BarChart3, DollarSign, Brain,
  UserCheck, CheckCircle2, AlertCircle, Play, Star, ArrowRight, Zap,
  TrendingUp, MessageCircle, Crown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { billingPlans } from "@/lib/billing-plans";
import glowflowEmblem from "@/assets/glowflow-emblem.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "GlowVitta — Gestão para Estética e Saúde" },
      { name: "description", content: "Agenda inteligente, CRM, pacotes, financeiro e IA que faz seu negócio crescer — salões, clínicas e bem-estar. Teste 14 dias grátis, sem cartão." },
      { property: "og:title", content: "GlowVitta — Gestão para Estética e Saúde" },
      { property: "og:description", content: "Agenda inteligente, CRM premium, pacotes, IA de crescimento. Tudo num só sistema." },
    ],
  }),
  component: Landing,
});

const GRADIENT = "bg-gradient-to-r from-rose-500 to-pink-500";
const GRADIENT_TEXT = "bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent";

const modulos = [
  { icon: Calendar, tag: "CORE", title: "Agenda Inteligente", desc: "Drag-and-drop, validação de conflitos, gestão por profissional, bloqueio de horários. Zero double-booking." },
  { icon: Users, tag: "CORE", title: "CRM de Clientes", desc: "Ficha completa com histórico, observações, alergias, preferências, aniversário e indicadores de fidelidade." },
  { icon: UserCheck, tag: "OPERACIONAL", title: "Gestão de Profissionais", desc: "Cadastro por especialidade, horários por dia, vínculo com agenda, comissão por serviço." },
  { icon: Package, tag: "COMERCIAL", title: "Pacotes & Sessões", desc: "Pacotes com validade, sessões usadas, pagamentos parcelados, saldo restante por cliente." },
  { icon: DollarSign, tag: "GESTÃO", title: "Financeiro & KPIs", desc: "Receita por período, ticket médio, formas de pagamento, projeções e DRE em tempo real." },
  { icon: Brain, tag: "IA", title: "AI Growth Engine", desc: "Motor de IA que analisa dados, detecta oportunidades e gera mensagens personalizadas prontas para enviar." },
];

const dores = [
  "Agenda no papel ou no WhatsApp — cheia de erros, conflitos e horários perdidos",
  "Clientes sumindo sem que você perceba ou reaja a tempo de reativar",
  "Sem controle de receita real — só um número solto no final do mês",
  "Pacotes vendidos no caderno, sessões perdidas, clientes sem controle",
  "Sem visão de quais serviços geram mais ou quais profissionais são mais rentáveis",
  "No-show alto por falta de confirmação automática e lembrete pré-atendimento",
];

const steps = [
  { n: "01", t: "Configure seu salão", d: "Nome, logo, cor da marca, slug público. Sistema com a cara do seu negócio em minutos." },
  { n: "02", t: "Cadastre serviços e equipe", d: "Serviços com duração e valor, profissionais com especialidades e horários por dia." },
  { n: "03", t: "Receba agendamentos", d: "Link público para o cliente agendar sozinho 24/7, ou lançamento manual pela recepção." },
  { n: "04", t: "Cresça com IA", d: "Sistema analisa histórico, sugere ações concretas pra aumentar receita e reativar clientes." },
];

const aiBenefits = [
  "Dashboard de Custos vs Retorno: saiba o lucro real do mês (Pro e Enterprise)",
  "Reativa clientes inativos automaticamente",
  "Detecta horários fracos e sugere promoções",
  "Mensagens prontas para WhatsApp em 1 clique",
  "Insights de conversão por serviço e profissional",
];

const insights = [
  { tag: "ALTA", color: "bg-rose-500/15 text-rose-300 border-rose-500/30", title: "8 clientes inativos há +45 dias", desc: "Recuperáveis com mensagem personalizada. Impacto estimado +R$ 2.800." },
  { tag: "MÉDIA", color: "bg-amber-500/15 text-amber-300 border-amber-500/30", title: "Terças 14h-16h: 3 slots vagos", desc: "Padrão semanal de baixa ocupação. Sugestão: promo manicure expressa." },
  { tag: "OPORTUNIDADE", color: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", title: "Pacote facial: 60% de conversão", desc: "Campanha sugerida para base inativa. Impacto estimado +R$ 8.400." },
];

const testimonials = [
  { nome: "Ana Silveira", salao: "Studio Ana Silveira", txt: "Reduzi no-show em 60% e aumentei o ticket médio em 35% no primeiro mês de uso do GlowVitta." },
  { nome: "Marcos Costa", salao: "Espaço Beleza Premium", txt: "A IA de reativação trouxe clientes de volta. Em 3 semanas recuperei R$ 4.200 em serviços." },
  { nome: "Juliana Ramos", salao: "Rede Bella Vita", txt: "Gerenciar 3 unidades ficou simples. Cada salão é um ambiente isolado, mas eu vejo tudo." },
];

const planos = [
  { nome: "Starter", preco: "R$ 39,00", desc: "Para profissionais de estética começando a se organizar.", features: ["Até 2 profissionais", "Agenda completa", "CRM de clientes", "Link público de agendamento", "Relatórios básicos"] },
  { nome: "Pro", preco: "R$ 79,00", desc: "O plano mais escolhido por salões e clínicas em crescimento.", features: ["Até 8 profissionais", "Tudo do Starter", "Link na Bio Personalizado", "Dashboard de Custos vs Retorno", "Consultor financeiro com IA", "AI Growth com mensagens por IA", "Pacotes e sessões", "WhatsApp ilimitado", "Suporte prioritário"], destaque: true },
  { nome: "Enterprise", preco: "R$ 129,90", desc: "Para redes e operações high-end.", features: ["⭐ Secretária IA no WhatsApp 24h (conexão por QR Code)", "Profissionais ilimitados", "Página de Vendas Exclusiva", "Dashboard de Custos vs Retorno", "Consultor financeiro com IA", "AI Growth com mensagens por IA", "White-label", "Multi-unidade", "API e integrações", "Onboarding dedicado", "Gerente de sucesso"] },
];

const faqs = [
  { q: "Preciso instalar alguma coisa?", a: "Não. O GlowVitta roda 100% no navegador, no celular e no computador. Basta criar a conta e começar a usar." },
  { q: "E se eu já tiver dados em outro sistema?", a: "Importamos sua base de clientes e serviços por planilha. Nosso time faz a migração com você no plano Pro e Enterprise." },
  { q: "A IA realmente funciona?", a: "Sim. A IA analisa o histórico real do seu salão e gera sugestões concretas — quem reativar, qual horário promover, qual pacote oferecer." },
  { q: "Posso cancelar quando quiser?", a: "Sim, sem multa e sem fidelidade. O teste é de 14 dias e nem pedimos cartão de crédito." },
  { q: "Funciona para barbearia e estética?", a: "Funciona para qualquer salão de beleza, estética, barbearia, nail bar ou clínica de bem-estar." },
  { q: "Como funciona o link de agendamento público?", a: "Cada salão recebe um link único (ex: glowvitta.app/agendar/seu-salao). Você compartilha no Instagram, WhatsApp e o cliente reserva sozinho." },
];

function Landing() {
  const { user, loading } = useAuth();
  if (!loading && user) return <Navigate to="/app/dashboard" />;

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-rose-100 bg-gradient-to-r from-rose-50/90 via-white/90 to-pink-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="GlowVitta — página inicial" className="flex shrink-0 items-center gap-2">
            <span aria-hidden className={`h-10 w-10 ${GRADIENT}`} style={{ WebkitMaskImage: `url(${glowflowEmblem})`, maskImage: `url(${glowflowEmblem})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }} />
            <span className={`text-lg font-bold ${GRADIENT_TEXT}`}>GlowVitta</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 lg:flex">
            <a href="#modulos" className="hover:text-zinc-900">Módulos</a>
            <a href="#como" className="hover:text-zinc-900">Como funciona</a>
            <a href="#planos" className="hover:text-zinc-900">Planos</a>
            <Link to="/demo/dashboard" className="hover:text-zinc-900">Demo</Link>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link to="/entrar"><Button variant="ghost" size="sm" className="px-2 sm:px-3">Entrar</Button></Link>
            <Link to="/entrar"><Button size="sm" className="bg-landing-ink px-2 text-landing-surface hover:bg-landing-ink/90 sm:px-3">Começar grátis</Button></Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 text-center md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.12),transparent_60%)]" />
        <div className="mx-auto max-w-5xl">
          <Badge className={`mb-6 ${GRADIENT} px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-rose-500/30 hover:opacity-90`}>
            <Sparkles className="mr-1.5 h-3 w-3" /> Estética e Saúde: salões, clínicas e bem-estar
          </Badge>
          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Seu salão rodando em <br className="hidden md:block" />
            <span className={GRADIENT_TEXT}>piloto automático</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-zinc-600">
            Agenda inteligente, CRM premium, pacotes, IA de crescimento — tudo em um sistema que entende o seu negócio.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/entrar">
              <Button size="lg" className={`h-14 px-8 text-base font-semibold ${GRADIENT} text-white shadow-xl shadow-rose-500/30 hover:opacity-90`}>
                Começar grátis <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/demo/dashboard">
              <Button size="lg" variant="outline" className="h-14 border-zinc-300 px-8 text-base font-semibold">
                <Play className="mr-2 h-4 w-4" /> Ver demonstração
              </Button>
            </Link>
          </div>
          <p className="mt-5 text-sm text-zinc-500">Sem cartão de crédito · 14 dias grátis · Setup em 5 minutos</p>
        </div>
      </section>

      {/* STATS */}
      <section className={`${GRADIENT} px-6 py-14 text-white`}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { v: "+3.500", l: "Salões ativos" },
            { v: "2M+", l: "Agendamentos/ano" },
            { v: "94%", l: "Taxa de retenção" },
            { v: "4.9★", l: "Avaliação média" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-4xl font-black md:text-5xl">{s.v}</div>
              <div className="mt-1 text-sm font-medium text-white/90">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MODULOS */}
      <section id="modulos" className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <Badge variant="outline" className="mb-3">Plataforma completa</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">6 módulos. Um sistema. <span className={GRADIENT_TEXT}>Zero fricção.</span></h2>
            <p className="mt-4 text-lg text-zinc-600">Tudo integrado. Adeus às 5 ferramentas diferentes.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modulos.map((m) => (
              <Card key={m.title} className="group border-zinc-200/80 bg-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-500/10">
                <CardContent className="p-7">
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${GRADIENT} text-white shadow-lg shadow-rose-500/25`}>
                    <m.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="mb-3 text-[10px] font-bold uppercase tracking-wider">{m.tag}</Badge>
                  <h3 className="text-lg font-bold">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{m.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-3 border-rose-300 text-rose-600">Pra quem é</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Reconhece alguma dessas dores?</h2>
            <p className="mt-4 text-lg text-zinc-600">Se sim, o GlowVitta foi feito para você.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {dores.map((d) => (
              <div key={d} className="flex items-start gap-4 rounded-2xl border border-rose-100 bg-rose-50/50 p-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-500/10">
                  <AlertCircle className="h-5 w-5 text-rose-600" />
                </div>
                <p className="text-sm font-medium leading-relaxed text-zinc-700">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="como" className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <Badge variant="outline" className="mb-3">Como funciona</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Do zero ao operando em <span className={GRADIENT_TEXT}>menos de 1 hora</span></h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-zinc-200 bg-white p-7">
                <div className={`text-5xl font-black ${GRADIENT_TEXT}`}>{s.n}</div>
                <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI GROWTH SECTION */}
      <section className="bg-zinc-900 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge className={`${GRADIENT} mb-4 text-white`}><Brain className="mr-1.5 h-3 w-3" /> AI Growth Engine</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">IA que cresce o seu salão <span className={GRADIENT_TEXT}>no automático</span></h2>
            <p className="mt-4 text-lg text-zinc-400">Não é só um chatbot. É um motor que analisa seu histórico, identifica oportunidades reais e entrega ações prontas.</p>
            <ul className="mt-8 space-y-3">
              {aiBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${GRADIENT}`}>
                    <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="font-medium text-zinc-200">{b}</span>
                </li>
              ))}
            </ul>
            <Link to="/demo/dashboard"><Button size="lg" className={`mt-8 ${GRADIENT} h-12 px-7 text-white hover:opacity-90`}>Ver IA em ação <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
          </div>
          <div className="space-y-4">
            {insights.map((i) => (
              <div key={i.title} className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-800/60 to-zinc-900 p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={`${i.color} font-bold`}>{i.tag}</Badge>
                  <Zap className="h-4 w-4 text-zinc-500" />
                </div>
                <h4 className="mt-3 font-bold text-white">{i.title}</h4>
                <p className="mt-1.5 text-sm text-zinc-400">{i.desc}</p>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" className={`${GRADIENT} h-8 text-xs text-white hover:opacity-90`}><MessageCircle className="mr-1 h-3 w-3" /> Gerar mensagem</Button>
                  <Button size="sm" variant="ghost" className="h-8 text-xs text-zinc-300 hover:bg-zinc-800 hover:text-white">Detalhes</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-3">Cases reais</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Quem usa, recomenda</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.nome} className="border-zinc-200 bg-white">
                <CardContent className="p-7">
                  <div className="mb-3 flex gap-0.5">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-700">"{t.txt}"</p>
                  <div className="mt-5 flex items-center gap-3 border-t pt-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${GRADIENT} font-bold text-white`}>{t.nome[0]}</div>
                    <div>
                      <div className="text-sm font-bold">{t.nome}</div>
                      <div className="text-xs text-zinc-500">{t.salao}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECRETARIA IA */}
      <section id="secretaria-ia" className="relative overflow-hidden bg-zinc-900 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="min-w-0">
            <Badge className={`${GRADIENT} mb-4 text-white`}><Crown className="mr-1 h-3 w-3" /> Exclusivo Enterprise</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Sua clínica atendendo e agendando <span className={GRADIENT_TEXT}>24h no WhatsApp</span></h2>
            <p className="mt-4 text-lg text-zinc-300">Mesmo enquanto você dorme ou atende em cabine. A Secretária IA conversa como gente, entende o horário que a cliente quer e marca direto na sua agenda.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Zero clientes perdidas", "Resposta no primeiro segundo, de dia ou de madrugada."],
                ["Agenda de verdade", "Lê horários livres, almoço e folgas antes de confirmar."],
                ["Conexão por QR Code", "Use o WhatsApp que você já tem, sem trocar de número."],
                ["Número protegido", "Só responde quem chamou e pausa quando você assume."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 font-bold"><CheckCircle2 className="h-4 w-4 shrink-0 text-rose-400" />{t}</div>
                  <p className="mt-1 text-sm text-zinc-400">{d}</p>
                </li>
              ))}
            </ul>
            <a href="#planos" className="mt-8 inline-block"><Button className={`${GRADIENT} text-white hover:opacity-90`}>Quero a Secretária IA</Button></a>
          </div>
          <div className="mx-auto w-full max-w-sm min-w-0 rounded-[2rem] border border-white/10 bg-zinc-800 p-4 shadow-2xl shadow-rose-500/20">
            <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full ${GRADIENT} text-sm font-bold`}>G</div>
              <div><div className="text-sm font-bold">Clínica Bella</div><div className="text-xs text-emerald-400">online</div></div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-700 px-3 py-2">Oi, boa noite! Vocês têm horário para limpeza de pele sexta depois das 17h? <span className="block text-right text-[10px] text-zinc-400">23:15</span></div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-700 px-3 py-2">Oi, Débora! ✨ Temos sim: 17h30 com a Camila. Posso confirmar para você? <span className="block text-right text-[10px] text-emerald-200">23:15</span></div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-zinc-700 px-3 py-2">Pode sim, por favor!</div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-700 px-3 py-2">Perfeito! Sexta às 17h30 está confirmado. Te esperamos com carinho 💖</div>
            </div>
            <div className="mt-4 rounded-xl bg-emerald-500/15 px-3 py-2 text-center text-xs font-semibold text-emerald-300">✅ Agendamento inserido automaticamente na agenda</div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="planos" className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <Badge variant="outline" className="mb-3">Planos</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Para cada <span className={GRADIENT_TEXT}>tamanho de salão</span></h2>
            <p className="mt-4 text-lg text-zinc-600">14 dias grátis em qualquer plano. Sem cartão.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {planos.map((p) => (
              <Card key={p.nome} className={p.destaque ? "relative min-w-0 md:scale-105 border-0 bg-zinc-900 text-white shadow-2xl shadow-rose-500/20" : "min-w-0 border-zinc-200 bg-white"}>
                {p.destaque && (
                  <Badge className={`absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap ${GRADIENT} text-white shadow-lg`}>
                    <Crown className="mr-1 h-3 w-3" /> Mais escolhido
                  </Badge>
                )}
                <CardContent className="p-8 md:p-6 lg:p-8">
                  <h3 className="text-xl font-bold">{p.nome}</h3>
                  <PlanPrice nome={p.nome} preco={p.preco} destaque={!!p.destaque} />
                  <p className={`mt-3 text-sm ${p.destaque ? "text-zinc-400" : "text-zinc-600"}`}>{p.desc}</p>
                  <ul className="mt-7 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${p.destaque ? "text-rose-400" : "text-rose-500"}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/entrar" className="mt-7 block">
                    <Button className={p.destaque ? `w-full ${GRADIENT} text-white hover:opacity-90` : "w-full"} variant={p.destaque ? "default" : "outline"}>Começar grátis</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <Badge variant="outline" className="mb-3">Dúvidas</Badge>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Perguntas frequentes</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="rounded-xl border border-zinc-200 bg-white px-5">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-zinc-600">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={`${GRADIENT} px-6 py-24 text-center text-white`}>
        <div className="mx-auto max-w-3xl">
          <TrendingUp className="mx-auto mb-5 h-12 w-12" />
          <h2 className="text-4xl font-black tracking-tight md:text-5xl">Pronto para crescer no automático?</h2>
          <p className="mt-4 text-lg text-white/90">Junte-se a salões, clínicas e espaços de bem-estar que transformaram a gestão com GlowVitta.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/entrar">
              <Button size="lg" className="h-14 bg-white px-8 text-base font-bold text-rose-600 hover:bg-zinc-100">
                Começar grátis agora <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/demo/dashboard">
              <Button size="lg" variant="outline" className="h-14 border-white/40 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white">
                <Play className="mr-2 h-4 w-4" /> Ver demonstração
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-900 px-6 py-12 text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <img src={glowflowEmblem} alt="" loading="lazy" width={36} height={36} className="h-9 w-9 rounded-md bg-landing-surface object-contain p-1" />
            <span className="font-bold text-white">GlowVitta</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} GlowVitta — Gestão para Estética e Saúde</p>
        </div>
      </footer>
    </div>
  );
}

function PlanPrice({ nome, preco, destaque }: { nome: string; preco: string; destaque: boolean }) {
  const [anual, setAnual] = useState(false);
  const plan = Object.values(billingPlans).find((b) => b.name === nome)!;
  const muted = destaque ? "text-zinc-400" : "text-zinc-500";
  const fmt = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div className="mt-3">
      <div className={`mb-3 inline-flex rounded-full p-1 text-xs font-semibold ${destaque ? "bg-white/10" : "bg-zinc-100"}`}>
        {[false, true].map((a) => (
          <button key={String(a)} type="button" onClick={() => setAnual(a)} className={`rounded-full px-3 py-1 transition ${anual === a ? (destaque ? "bg-white text-zinc-900" : "bg-white text-zinc-900 shadow-sm") : muted}`}>
            {a ? `Anual −${plan.annualDiscount}%` : "Mensal"}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-1">
        <span className="whitespace-nowrap text-4xl font-black lg:text-5xl">{anual ? `R$ ${fmt(plan.annualAmount)}` : preco}</span>
        <span className={muted}>{anual ? "/ano" : "/mês"}</span>
      </div>
      {anual && <p className={`mt-1 text-xs ${muted}`}>Equivale a R$ {fmt(plan.annualAmount / 12)}/mês · renova a cada 12 meses</p>}
    </div>
  );
}
