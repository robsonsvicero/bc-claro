"use client";

import { useRef, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { pilares, prioridades, statusOptions } from "@/lib/constants";
import type { Evidencia } from "@/lib/types";
import { evidenceSchema, type EvidenceInput } from "@/lib/validations";

export function EvidenceForm({
  evidence,
  action
}: {
  evidence?: Evidencia;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<EvidenceInput>({
    resolver: zodResolver(evidenceSchema),
    defaultValues: {
      codigo: evidence?.codigo || "",
      pilar: evidence?.pilar || "Clareza",
      indicador: evidence?.indicador || "",
      categoria: evidence?.categoria || "",
      problema: evidence?.problema || "",
      sintomas: evidence?.sintomas || "",
      impacto: evidence?.impacto || "",
      prioridade: evidence?.prioridade || "Média",
      recomendacao: evidence?.recomendacao || "",
      fundamento: evidence?.fundamento || "",
      exemplo_positivo: evidence?.exemplo_positivo || "",
      exemplo_negativo: evidence?.exemplo_negativo || "",
      conteudo_relacionado: evidence?.conteudo_relacionado || "",
      casos_relacionados: evidence?.casos_relacionados || "",
      status: evidence?.status || "Rascunho",
      ultima_revisao: evidence?.ultima_revisao || ""
    }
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
          <Field label="Código" error={errors.codigo?.message}>
            <Input placeholder="CLA-001" {...register("codigo")} />
          </Field>
          <Field label="Pilar" error={errors.pilar?.message}>
            <Select {...register("pilar")}>
              {pilares.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </Field>
          <Field label="Indicador" error={errors.indicador?.message}>
            <Input placeholder="Ex: Proposta de valor" {...register("indicador")} />
          </Field>
          <Field label="Categoria" error={errors.categoria?.message}>
            <Input placeholder="Ex: Homepage, SEO, UX writing" {...register("categoria")} />
          </Field>
          <Field label="Prioridade" error={errors.prioridade?.message}>
            <Select {...register("prioridade")}>
              {prioridades.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </Field>
          <Field label="Status" error={errors.status?.message}>
            <Select {...register("status")}>
              {statusOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </Field>
          <Field label="Última revisão" error={errors.ultima_revisao?.message}>
            <Input type="date" {...register("ultima_revisao")} />
          </Field>
        </div>
      </Card>

      <Card>
        <div className="grid gap-5">
          <Field label="Problema" error={errors.problema?.message}>
            <Textarea placeholder="Descreva o problema observado." {...register("problema")} />
          </Field>
          <Field label="Sintomas" error={errors.sintomas?.message}>
            <Textarea placeholder="Sinais recorrentes que indicam esse problema." {...register("sintomas")} />
          </Field>
          <Field label="Impacto" error={errors.impacto?.message}>
            <Textarea placeholder="Impacto estratégico, comercial ou de experiência." {...register("impacto")} />
          </Field>
          <Field label="Recomendação" error={errors.recomendacao?.message}>
            <Textarea placeholder="Como corrigir ou evoluir." {...register("recomendacao")} />
          </Field>
          <Field label="Fundamento" error={errors.fundamento?.message}>
            <Textarea placeholder="Racional consultivo, referência ou princípio." {...register("fundamento")} />
          </Field>
        </div>
      </Card>

      <Card>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Exemplo positivo" error={errors.exemplo_positivo?.message}>
            <Textarea {...register("exemplo_positivo")} />
          </Field>
          <Field label="Exemplo negativo" error={errors.exemplo_negativo?.message}>
            <Textarea {...register("exemplo_negativo")} />
          </Field>
          <Field label="Conteúdo relacionado" error={errors.conteudo_relacionado?.message}>
            <Textarea {...register("conteudo_relacionado")} />
          </Field>
          <Field label="Casos em que apareceu" error={errors.casos_relacionados?.message}>
            <Textarea {...register("casos_relacionados")} />
          </Field>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button disabled={isPending}>
          <Save className="h-4 w-4" />
          {isPending ? "Salvando..." : "Salvar evidência"}
        </Button>
      </div>
    </form>
  );
}
