import { redirect } from "next/navigation";
import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getAdminContext() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || data.user.app_metadata?.role !== "admin") return null;
  return { supabase, user: data.user };
}

export async function requireAdmin() {
  if (!isSupabaseConfigured()) return null;
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  return context;
}
