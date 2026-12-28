"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const ownerId = process.env.WEBFIKRA_OWNER_ID;

  if (!email || !password) {
    redirect("/restaurants/login?error=missing_fields");
  }

  if (!ownerId) {
    redirect("/restaurants/login?error=configuration");
  }

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/restaurants/login?error=configuration");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    redirect("/restaurants/login?error=invalid_credentials");
  }

  if (data.user.id !== ownerId) {
    await supabase.auth.signOut();
    redirect("/restaurants/login?error=not_owner");
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/restaurants/login");
}
