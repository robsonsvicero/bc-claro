import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { EvidenceCard } from "@/components/evidence-card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { pilares, prioridades, statusOptions } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import type { Evidencia } from "@/lib/types";

export default async function EvidenciasPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("evidencias").select("*").order("created_at", { ascending: false });

  if (params.q) query = query.or(`problema.ilike.%${params.q}%,indicador.ilike.%${params.q}%,impacto.ilike.%${params.q}%`);
  if (params.pilar) query = query.eq("pilar", params.pilar);
  if (params.indicador) query = query.ilike("indicador", `%${params.indicador}%`);
  if (params.prioridade) query = query.eq("prioridade", params.prioridade);
  if (params.status) query = query.eq("status", params.status);

  const { data = [] } = await query;
  const evidencias = data as Evidencia[];

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Evidências"
          title="Biblioteca estratégica C.L.A.R.O."
          description="Busque padrões recorrentes, filtre por pilar e encontre rapidamente argumentos para relatórios e propostas."
          action={
            <Link href="/evidencias/nova">
              <Button>
                <PlusCircle className="h-4 w-4" />
                Nova evidência
              </Button>
            </Link>
          }
        />
        <Card>
          <form className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted" />
              <Input name="q" defaultValue={params.q} placeholder="Buscar" className="pl-9" />
            </div>
            <Select name="pilar" defaultValue={params.pilar || ""}>
              <option value="">Todos os pilares</option>
              {pilares.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Input name="indicador" defaultValue={params.indicador} placeholder="Indicador" />
            <Select name="prioridade" defaultValue={params.prioridade || ""}>
              <option value="">Prioridade</option>
              {prioridades.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Select name="status" defaultValue={params.status || ""}>
              <option value="">Status</option>
              {statusOptions.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Button variant="secondary">Filtrar</Button>
          </form>
        </Card>
        {evidencias.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {evidencias.map((evidence) => <EvidenceCard key={evidence.id} evidence={evidence} />)}
          </div>
        ) : (
          <EmptyState title="Nenhuma evidência encontrada" description="Ajuste os filtros ou registre a primeira evidência do diagnóstico." />
        )}
      </div>
    </AppShell>
  );
}
