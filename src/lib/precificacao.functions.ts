import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { calcularPreco, podePrecificar } from "./precificacao";

export const aplicarPreco = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({
    salaoId: z.string().uuid(), servicoId: z.string().uuid(),
    insumos: z.array(z.object({ nome: z.string().max(120), quantidade: z.number().finite().nonnegative(), custo: z.number().finite().nonnegative() })).max(100),
    custoMensal: z.number().finite().nonnegative(), horasMensais: z.number().finite().positive(), duracao: z.number().finite().positive(),
    taxa: z.number().finite().nonnegative(), comissao: z.number().finite().nonnegative(), margem: z.number().finite().nonnegative(),
  }))
  .handler(async ({ data, context }) => {
    const db = context.supabase;
    const { data: membro, error: memberError } = await db.from("salao_user").select("id").eq("salao_id", data.salaoId).eq("user_id", context.userId).eq("ativo", true).in("role", ["owner", "admin"]).limit(1);
    if (memberError) throw memberError;
    if (!membro?.length) throw new Error("Somente o proprietário ou administrador pode aplicar preços.");
    const { data: salao, error: planError } = await db.from("salao").select("plano").eq("id", data.salaoId).single();
    if (planError) throw planError;
    if (!podePrecificar(salao.plano)) throw new Error("Precificação exclusiva dos planos Pro e Enterprise.");
    const resultado = calcularPreco(data);
    const { data: atualizado, error } = await db.from("servico").update({ valor: resultado.sugerido }).eq("company_id", data.salaoId).eq("id", data.servicoId).select("id,valor").single();
    if (error) throw error;
    return atualizado;
  });