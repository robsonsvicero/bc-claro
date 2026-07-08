import { Card } from "@/components/ui/card";

export default function SetupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-mist px-6 py-12">
      <Card className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Configuração necessária
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-ink">
          Conecte o Supabase para iniciar a Base C.L.A.R.O.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Crie um arquivo <code className="rounded bg-mist px-1.5 py-0.5">.env.local</code> na raiz
          do projeto e preencha as credenciais do Supabase.
        </p>
        <pre className="mt-6 overflow-auto rounded-md bg-night p-5 text-sm leading-6 text-paper">
{`NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon`}
        </pre>
        <p className="mt-5 text-sm leading-6 text-muted">
          Esses valores ficam no painel do Supabase em Project Settings &gt; API. Depois de salvar o
          arquivo, reinicie o servidor com <code className="rounded bg-mist px-1.5 py-0.5">npm run dev</code>.
        </p>
      </Card>
    </main>
  );
}
