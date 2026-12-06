import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Crown, Lock, MessageCircle, QrCode, ShieldCheck, CalendarCheck, Moon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UpgradeModal } from "@/components/UpgradeModal";
import { supabase } from "@/integrations/supabase/client";
import { useSalao } from "@/hooks/useSalao";

export const Route = createFileRoute("/app/secretaria-ia")({
  head: () => pageHead("Secretária IA", "Atendimento e agendamento 24h no WhatsApp com IA, exclusivo do plano Enterprise do GlowVitta."),
  component: SecretariaIA,
});

const pilares = [
  { icon: Moon, t: "Atende 24h", d: "Responde na hora, inclusive de madrugada e fins de semana." },
  { icon: CalendarCheck, t: "Agenda sozinha", d: "Confere horários livres, almoço e folgas e marca na sua agenda." },
  { icon: QrCode, t: "Conexão por QR Code", d: "Use o WhatsApp que você já tem, sem trocar de número." },
  { icon: ShieldCheck, t: "Número protegido", d: "Só responde quem chamou e pausa quando você assume a conversa." },
];

const MSG = "A Secretária IA 24h no WhatsApp é exclusiva do Plano Enterprise. Automatize o atendimento da sua clínica e nunca mais perca uma cliente por demora no WhatsApp!";

function SecretariaIA() {
  const { salaoId } = useSalao();
  const [open, setOpen] = useState(false);
  const { data: plano } = useQuery({
    queryKey: ["salao-plano", salaoId],
    enabled: !!salaoId,
    queryFn: async () => (await supabase.from("salao").select("plano").eq("id", salaoId!).single()).data?.plano,
  });
  const unlocked = plano === "enterprise";

  return (
    <div className="min-w-0 space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <MessageCircle className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold">Secretária IA no WhatsApp</h1>
        <Badge><Crown className="mr-1 h-3 w-3" /> Enterprise</Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pilares.map((p) => (
          <Card key={p.t}><CardContent className="p-5">
            <p.icon className="h-5 w-5 text-primary" />
            <div className="mt-2 font-semibold">{p.t}</div>
            <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
          </CardContent></Card>
        ))}
      </div>
      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          {unlocked ? (
            <>
              <QrCode className="h-12 w-12 text-primary" />
              <h2 className="text-xl font-bold">Ativação assistida</h2>
              <p className="max-w-lg text-sm text-muted-foreground">Sua Secretária IA está incluída no plano. A conexão do seu WhatsApp por QR Code é feita junto com nossa equipe no seu onboarding: chame o suporte para agendar a ativação.</p>
              <Badge variant="outline">Status: aguardando conexão</Badge>
            </>
          ) : (
            <>
              <Lock className="h-12 w-12 text-muted-foreground" />
              <h2 className="text-xl font-bold">Recurso exclusivo do Enterprise</h2>
              <p className="max-w-lg text-sm text-muted-foreground">{MSG}</p>
              <Button onClick={() => setOpen(true)}>Fazer Upgrade para o Enterprise</Button>
            </>
          )}
        </CardContent>
      </Card>
      <UpgradeModal open={open} onOpenChange={setOpen} message={MSG} badge="Exclusivo Enterprise"
        items={["Secretária IA respondendo 24h no WhatsApp", "Agendamento automático na sua agenda", "Conexão por QR Code no seu número atual", "Todos os recursos do Pro inclusos"]} />
    </div>
  );
}
