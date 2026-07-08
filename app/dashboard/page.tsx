import Link from "next/link";
import { ArrowRight, BookOpen, Download, PlusCircle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";
import { pilares, pilarDescriptions, prioridades } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import type { Evidencia } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: evidencias = [] } = await supabase
    .from("evidencias")
    .select("*")
    .order("created_at", { ascending: false });

  const items = evidencias as Evidencia[];
  const byPilar = Object.fromEntries(pilares.map((pilar) => [pilar, items.filter((item) => item.pilar === pilar).length]));
  const byPriority = Object.fromEntries(prioridades.map((prioridade) => [prioridade, items.filter((item) => item.prioridade === prioridade).length]));

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Dashboard"
          title="Inteligência consultiva organizada."
          description="Uma visão rápida das evidências C.L.A.R.O. para transformar diagnóstico em recomendação, proposta e conteúdo."
          action={
            <Link href="/evidencias/nova">
              <Button>
                <PlusCircle className="h-4 w-4" />
                Nova evidência
              </Button>
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-night text-paper">
            <p className="text-sm text-paper/60">Total de evidências</p>
            <p className="mt-3 font-serif text-5xl font-semibold">{items.length}</p>
          </Card>
          {prioridades.map((prioridade) => (
            <Card key={prioridade}>
              <p className="text-sm text-muted">Prioridade {prioridade}</p>
              <p className="mt-3 font-serif text-4xl font-semibold text-ink">{byPriority[prioridade]}</p>
            </Card>
          ))}
        </div>

        <section className="space-y-4">
          <SectionHeader title="Pilares C.L.A.R.O." description="Distribuição das evidências por dimensão do método." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {pilares.map((pilar) => (
              <Card key={pilar}>
                <Badge tone="gold">{pilar}</Badge>
                <p className="mt-5 font-serif text-4xl font-semibold text-ink">{byPilar[pilar]}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{pilarDescriptions[pilar]}</p>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <section className="space-y-4">
            <SectionHeader title="Últimas evidências" />
            <div className="space-y-3">
              {items.slice(0, 5).map((item) => (
                <Link key={item.id} href={`/evidencias/${item.id}`} className="block">
                  <Card className="flex items-center justify-between gap-4 p-4 transition hover:shadow-soft">
                    <div>
                      <p className="font-medium text-ink">{item.problema}</p>
                      <p className="mt-1 text-sm text-muted">{item.pilar} · {item.indicador}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted" />
                  </Card>
                </Link>
              ))}
            </div>
          </section>
          <section className="space-y-4">
            <SectionHeader title="Atalhos rápidos" />
            <Card className="space-y-3">
              <Link href="/evidencias" className="flex items-center gap-3 rounded-md p-3 hover:bg-mist">
                <BookOpen className="h-4 w-4" /> Consultar evidências
              </Link>
              <Link href="/evidencias/nova" className="flex items-center gap-3 rounded-md p-3 hover:bg-mist">
                <PlusCircle className="h-4 w-4" /> Registrar evidência
              </Link>
              <Link href="/exportar" className="flex items-center gap-3 rounded-md p-3 hover:bg-mist">
                <Download className="h-4 w-4" /> Exportar contexto IA
              </Link>
            </Card>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
