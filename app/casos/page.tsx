import { Trash2 } from "lucide-react";
import { createCase, deleteCase } from "@/app/actions";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { CaseForm } from "@/components/forms/case-form";
import { PageHeader } from "@/components/page-header";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import type { Caso } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default async function CasesPage({
  searchParams
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data = [] } = await supabase
    .from("casos")
    .select("*")
    .order("created_at", { ascending: false });
  const casos = data as Caso[];

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Casos anonimizados"
          title="Aprendizados sem expor clientes."
          description="Registre padrões de projeto, soluções aplicadas e resultados observados para sustentar recomendações futuras."
        />
        {params.salvo ? (
          <Card className="border-gold/30 bg-gold/10 py-4 text-sm font-medium text-graphite">
            Caso salvo com sucesso.
          </Card>
        ) : null}
        <CaseForm action={createCase} />

        <section className="space-y-4">
          <SectionHeader title="Casos cadastrados" />
          {casos.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {casos.map((caso) => {
                const remove = deleteCase.bind(null, caso.id);
                return (
                  <Card key={caso.id}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-ink">{caso.segmento}</h3>
                        <p className="mt-1 text-sm text-muted">
                          {caso.tipo_projeto || "Projeto sem tipo"} · {formatDate(caso.created_at)}
                        </p>
                      </div>
                      <form action={remove}>
                        <Button variant="ghost" className="h-10 px-3" title="Excluir caso">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                    <div className="mt-5 grid gap-4 text-sm leading-6 text-muted md:grid-cols-2">
                      <p><strong className="text-ink">Índice inicial:</strong> {caso.indice_inicial ?? "N/I"}</p>
                      <p><strong className="text-ink">Índice final:</strong> {caso.indice_final ?? "N/I"}</p>
                      <p className="md:col-span-2"><strong className="text-ink">Problemas:</strong> {caso.principais_problemas || "Não informado"}</p>
                      <p className="md:col-span-2"><strong className="text-ink">Resultado:</strong> {caso.resultado_observado || "Não informado"}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <EmptyState title="Nenhum caso cadastrado" description="Cadastre casos anonimizados para criar repertório consultivo sem identificar clientes." />
          )}
        </section>
      </div>
    </AppShell>
  );
}
