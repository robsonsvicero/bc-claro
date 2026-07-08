import { Download } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CopyMarkdownButton } from "@/components/copy-markdown-button";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { pilares, prioridades, statusOptions } from "@/lib/constants";
import { evidencesToContextMarkdown } from "@/lib/markdown";
import { createClient } from "@/lib/supabase/server";
import type { Evidencia } from "@/lib/types";

export default async function ExportPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("evidencias").select("*").order("codigo", { ascending: true });

  if (params.q) query = query.or(`problema.ilike.%${params.q}%,indicador.ilike.%${params.q}%,fundamento.ilike.%${params.q}%`);
  if (params.pilar) query = query.eq("pilar", params.pilar);
  if (params.prioridade) query = query.eq("prioridade", params.prioridade);
  if (params.status) query = query.eq("status", params.status);

  const { data = [] } = await query;
  const evidencias = data as Evidencia[];
  const markdown = evidencesToContextMarkdown(evidencias);

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Exportação"
          title="Contexto pronto para IA."
          description="Filtre as evidências mais relevantes e copie um bloco Markdown estruturado para prompts, relatórios e propostas."
          action={<CopyMarkdownButton markdown={markdown} label="Copiar contexto" />}
        />
        <Card>
          <form className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
            <Input name="q" defaultValue={params.q} placeholder="Buscar contexto" />
            <Select name="pilar" defaultValue={params.pilar || ""}>
              <option value="">Todos os pilares</option>
              {pilares.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Select name="prioridade" defaultValue={params.prioridade || ""}>
              <option value="">Prioridade</option>
              {prioridades.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Select name="status" defaultValue={params.status || ""}>
              <option value="">Status</option>
              {statusOptions.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Button variant="secondary">
              <Download className="h-4 w-4" />
              Gerar
            </Button>
          </form>
        </Card>
        {evidencias.length ? (
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{evidencias.length} evidência(s) no contexto</p>
            </div>
            <pre className="max-h-[560px] overflow-auto whitespace-pre-wrap rounded-md bg-night p-5 text-sm leading-6 text-paper">
              {markdown}
            </pre>
          </Card>
        ) : (
          <EmptyState title="Nenhum contexto para exportar" description="Ajuste os filtros para gerar um bloco Markdown com as evidências selecionadas." />
        )}
      </div>
    </AppShell>
  );
}
