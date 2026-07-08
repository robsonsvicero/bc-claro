"use client";

import { useRef, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { caseSchema, type CaseInput } from "@/lib/validations";

export function CaseForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<CaseInput>({
    resolver: zodResolver(caseSchema)
  });

  return (
    <form
      ref={formRef}
      className="space-y-6"
      onSubmit={handleSubmit(() => {
        if (!formRef.current) return;
        const formData = new FormData(formRef.current);
        startTransition(() => action(formData));
      })}
    >
      <Card>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Segmento" error={errors.segmento?.message}>
            <Input placeholder="Ex: Educação, saúde, B2B industrial" {...register("segmento")} />
          </Field>
          <Field label="Tipo de projeto" error={errors.tipo_projeto?.message}>
            <Input placeholder="Ex: Diagnóstico digital" {...register("tipo_projeto")} />
          </Field>
          <Field label="Índice C.L.A.R.O. inicial" error={errors.indice_inicial?.message}>
            <Input type="number" min="0" max="100" {...register("indice_inicial")} />
          </Field>
          <Field label="Índice C.L.A.R.O. final" error={errors.indice_final?.message}>
            <Input type="number" min="0" max="100" {...register("indice_final")} />
          </Field>
          <Field label="Principais problemas" error={errors.principais_problemas?.message}>
            <Textarea {...register("principais_problemas")} />
          </Field>
          <Field label="Soluções aplicadas" error={errors.solucoes_aplicadas?.message}>
            <Textarea {...register("solucoes_aplicadas")} />
          </Field>
          <Field label="Resultado observado" error={errors.resultado_observado?.message}>
            <Textarea {...register("resultado_observado")} />
          </Field>
          <Field label="Evidências relacionadas" error={errors.evidencias_relacionadas?.message}>
            <Textarea placeholder="Códigos ou nomes das evidências." {...register("evidencias_relacionadas")} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Observações" error={errors.observacoes?.message}>
              <Textarea {...register("observacoes")} />
            </Field>
          </div>
        </div>
      </Card>
      <div className="flex justify-end">
        <Button disabled={isPending}>
          <Save className="h-4 w-4" />
          {isPending ? "Salvando..." : "Salvar caso"}
        </Button>
      </div>
    </form>
  );
}
