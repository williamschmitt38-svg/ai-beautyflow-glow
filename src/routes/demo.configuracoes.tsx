import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Palette, CreditCard, MessageSquare, Globe } from "lucide-react";

export const Route = createFileRoute("/demo/configuracoes")({ head: () => pageHead("Configurações · Demonstração", "Configurações · Demonstração: gestão de salões de beleza no GlowVitta."), component: DemoConfig });

function DemoConfig() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configurações</h1>
        <p className="text-muted-foreground">Personalize o GlowVitta para o seu salão</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2"><Building2 className="h-4 w-4 text-rose-500" /><h3 className="font-bold">Dados do salão</h3></div>
          <div className="space-y-3">
            <div><Label>Nome do salão</Label><Input defaultValue="Studio Beleza Excellence" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>CNPJ</Label><Input placeholder="Não informado na demonstração" /></div>
              <div><Label>Slug público</Label><Input defaultValue="studio-bela" /></div>
            </div>
            <div><Label>Endereço</Label><Input defaultValue="Rua das Flores, 123 — Jardins, São Paulo" /></div>
          </div>
        </CardContent></Card>

        <Card><CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2"><Palette className="h-4 w-4 text-rose-500" /><h3 className="font-bold">Identidade visual</h3></div>
          <div className="space-y-3">
            <div><Label>Cor primária</Label>
              <div className="mt-1 flex gap-2">{["#F43F5E", "#EC4899", "#8B5CF6", "#10B981", "#F59E0B"].map((c) => (
                <button key={c} className="h-9 w-9 rounded-full border-2 border-white shadow ring-1 ring-black/10" style={{ background: c }} />
              ))}</div>
            </div>
            <div><Label>Logo</Label>
              <div className="mt-1 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 text-white text-xl font-black">SB</div>
                <Button variant="outline" size="sm">Trocar logo</Button>
              </div>
            </div>
          </div>
        </CardContent></Card>

        <Card><CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2"><MessageSquare className="h-4 w-4 text-rose-500" /><h3 className="font-bold">Envio manual pelo seu WhatsApp</h3></div>
          <p className="text-sm text-muted-foreground">O AI Growth sugere a mensagem. Você revisa e envia pelo seu WhatsApp, com um toque.</p>
        </CardContent></Card>

        <Card><CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2"><CreditCard className="h-4 w-4 text-rose-500" /><h3 className="font-bold">Assinatura GlowVitta</h3></div>
          <div className="rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 p-4 text-white">
            <div className="text-xs uppercase tracking-wider opacity-80">Plano atual</div>
            <div className="text-2xl font-black">Pro</div>
            <div className="text-sm opacity-90">R$ 79/mês</div>
          </div>
          <Button variant="outline" className="mt-3 w-full">Gerenciar pagamento</Button>
        </CardContent></Card>

        <Card><CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2"><Globe className="h-4 w-4 text-rose-500" /><h3 className="font-bold">Página pública de agendamento</h3></div>
          <p className="text-sm text-muted-foreground">URL pública que você compartilha com clientes:</p>
          <div className="mt-2 rounded-lg border bg-muted p-3 text-sm font-mono">glowvitta.app/agendar/studio-bela</div>
          <Button variant="outline" className="mt-3 w-full">Copiar link</Button>
        </CardContent></Card>
      </div>
    </div>
  );
}
