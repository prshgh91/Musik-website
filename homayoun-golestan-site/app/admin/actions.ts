"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/auth";

const TABLES = {
  works: "works",
  timeline: "timeline_events",
  courses: "courses",
  journal: "blog_posts",
} as const;

type ContentKind = keyof typeof TABLES;

function textValue(formData: FormData, key: string, max = 12000) {
  const value = String(formData.get(key) ?? "").trim();
  return value ? value.slice(0, max) : null;
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const supabase = await createServerSupabase();
  if (!supabase) redirect("/admin/login?error=not-configured");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) redirect("/admin/login?error=credentials");
  if (data.user.app_metadata?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login?error=not-admin");
  }
  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createServerSupabase();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveContent(formData: FormData) {
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  const kind = String(formData.get("kind") ?? "") as ContentKind;
  if (!(kind === "works" || kind === "timeline" || kind === "courses" || kind === "journal")) redirect("/admin");

  const id = textValue(formData, "id", 80);
  const status = textValue(formData, "status", 20) ?? "draft";
  if (status !== "draft" && status !== "published") redirect(`/admin/${kind}?error=invalid`);

  let payload: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
  if (kind === "works") {
    const title = textValue(formData, "title", 180);
    const slug = textValue(formData, "slug", 180);
    const yearText = textValue(formData, "year", 4);
    if (!title || !slug || (yearText && !/^\d{4}$/.test(yearText))) redirect("/admin/works?error=required");
    payload = { ...payload, title, slug, year: yearText ? Number(yearText) : null, category: textValue(formData, "category", 100), description: textValue(formData, "description"), cover_path: textValue(formData, "cover_path", 500) };
  } else if (kind === "timeline") {
    const title = textValue(formData, "title", 180);
    if (!title) redirect("/admin/timeline?error=required");
    payload = { ...payload, title, event_date: textValue(formData, "event_date", 10), location: textValue(formData, "location", 180), category: textValue(formData, "category", 100), description: textValue(formData, "description") };
  } else if (kind === "courses") {
    const title = textValue(formData, "title", 180);
    const slug = textValue(formData, "slug", 180);
    if (!title || !slug) redirect("/admin/courses?error=required");
    payload = { ...payload, title, slug, summary: textValue(formData, "summary", 500), description: textValue(formData, "description"), duration: textValue(formData, "duration", 120), format: textValue(formData, "format", 120) };
  } else {
    const title = textValue(formData, "title", 180);
    const slug = textValue(formData, "slug", 180);
    if (!title || !slug) redirect("/admin/journal?error=required");
    payload = { ...payload, title, slug, excerpt: textValue(formData, "excerpt", 500), content: textValue(formData, "content"), cover_path: textValue(formData, "cover_path", 500), published_at: status === "published" ? new Date().toISOString() : null };
  }

  if (id) payload.id = id;
  const { error } = await (context.supabase as any).from(TABLES[kind]).upsert(payload);
  if (error) redirect(`/admin/${kind}?error=save`);
  redirect(`/admin/${kind}?saved=1`);
}

export async function deleteContent(formData: FormData) {
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  const kind = String(formData.get("kind") ?? "") as ContentKind;
  const id = textValue(formData, "id", 80);
  if (!(kind === "works" || kind === "timeline" || kind === "courses" || kind === "journal") || !id) redirect("/admin");
  const { error } = await (context.supabase as any).from(TABLES[kind]).delete().eq("id", id);
  if (error) redirect(`/admin/${kind}?error=delete`);
  redirect(`/admin/${kind}?deleted=1`);
}

export async function saveProfile(formData: FormData) {
  const context = await getAdminContext();
  if (!context) redirect("/admin/login");
  const displayName = textValue(formData, "display_name", 180);
  if (!displayName) redirect("/admin/profile?error=required");
  const roles = textValue(formData, "roles", 500)?.split(",").map((role) => role.trim()).filter(Boolean) ?? [];
  const payload = {
    id: 1,
    display_name: displayName,
    headline: textValue(formData, "headline", 240),
    roles,
    biography: textValue(formData, "biography"),
    artist_statement: textValue(formData, "artist_statement"),
    portrait_path: textValue(formData, "portrait_path", 500),
    updated_at: new Date().toISOString(),
  };
  const { error } = await (context.supabase as any).from("site_profile").upsert(payload, { onConflict: "id" });
  if (error) redirect("/admin/profile?error=save");
  redirect("/admin/profile?saved=1");
}
