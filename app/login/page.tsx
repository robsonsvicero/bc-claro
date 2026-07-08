import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 bg-mist lg:grid-cols-[1.1fr_0.9fr]">
      <section className="flex items-center px-8 py-12 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Base interna</p>
          <h1 className="mt-5 font-serif text-5xl font-semibold leading-none text-ink md:text-7xl">
            Base de Conhecimento C.L.A.R.O.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Evidências estratégicas, casos anonimizados e contexto pronto para alimentar relatórios,
            propostas comerciais e conteúdos com inteligência artificial.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center bg-night px-6 py-12">
        <div className="w-full max-w-md">
          <p className="mb-5 font-serif text-3xl font-semibold text-paper">Entrar</p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
