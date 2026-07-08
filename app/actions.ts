"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { caseSchema, evidenceSchema } from "@/lib/validations";

function formToObject(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function createEvidence(formData: FormData) {
  const input = evidenceSchema.parse(formToObject(formData));
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("evidencias")
    .insert(input)
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  revalidatePath("/evidencias");
  revalidatePath("/dashboard");
  redirect(`/evidencias/${data.id}`);
}

export async function updateEvidence(id: string, formData: FormData) {
  const input = evidenceSchema.parse(formToObject(formData));
  const supabase = await createClient();
  const { error } = await supabase
    .from("evidencias")
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/evidencias");
  revalidatePath(`/evidencias/${id}`);
  revalidatePath("/dashboard");
  redirect(`/evidencias/${id}?salvo=1`);
}

export async function archiveEvidence(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("evidencias")
    .update({ status: "Arquivado", updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/evidencias");
  revalidatePath("/dashboard");
}

export async function createCase(formData: FormData) {
  const input = caseSchema.parse(formToObject(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("casos").insert(input);

  if (error) throw new Error(error.message);
  revalidatePath("/casos");
  redirect("/casos?salvo=1");
}

export async function deleteCase(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("casos").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/casos");
}
