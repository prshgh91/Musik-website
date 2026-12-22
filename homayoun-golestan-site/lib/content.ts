import { DEFAULT_PROFILE } from "@/lib/initial-gallery";
import { INITIAL_GALLERY } from "@/lib/initial-gallery";
import { STORAGE_BUCKET } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ArtistProfile, PublicEntry, WorkItem } from "@/types/content";

type SupabaseLike = any;

function storageUrl(supabase: SupabaseLike, path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith("/")) return path;
  return supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function getProfile(): Promise<ArtistProfile> {
  const fallback = DEFAULT_PROFILE as ArtistProfile;
  const supabase = await createServerSupabase();
  if (!supabase) return fallback;
  try {
    const { data, error } = await (supabase as SupabaseLike)
      .from("site_profile")
      .select("display_name, headline, roles, biography, artist_statement, portrait_path")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return fallback;
    return {
      ...fallback,
      ...data,
      roles: Array.isArray(data.roles) ? data.roles : fallback.roles,
      portrait_path: storageUrl(supabase, data.portrait_path) ?? fallback.portrait_path,
    };
  } catch {
    return fallback;
  }
}

export async function getWorks(): Promise<WorkItem[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return INITIAL_GALLERY;
  try {
    const { data, error } = await (supabase as SupabaseLike)
      .from("works")
      .select("id, title, slug, year, category, description, cover_path")
      .eq("status", "published")
      .order("sort_order", { ascending: true });
    if (error || !data?.length) return INITIAL_GALLERY;
    return data.map((item: Record<string, unknown>) => ({
      id: String(item.id),
      title: typeof item.title === "string" ? item.title : null,
      slug: String(item.slug),
      year: typeof item.year === "number" ? item.year : null,
      category: typeof item.category === "string" ? item.category : null,
      description: typeof item.description === "string" ? item.description : null,
      image: storageUrl(supabase, typeof item.cover_path === "string" ? item.cover_path : null) ?? "/images/portrait.webp",
    }));
  } catch {
    return INITIAL_GALLERY;
  }
}

export async function getWorkBySlug(slug: string): Promise<WorkItem | null> {
  const fallback = INITIAL_GALLERY.find((item) => item.slug === slug);
  const supabase = await createServerSupabase();
  if (supabase) {
    try {
      const { data, error } = await (supabase as SupabaseLike)
        .from("works")
        .select("id, title, slug, year, category, description, cover_path")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (!error && data) {
        return {
          id: String(data.id),
          title: data.title ?? null,
          slug: String(data.slug),
          year: typeof data.year === "number" ? data.year : null,
          category: data.category ?? null,
          description: data.description ?? null,
          image: storageUrl(supabase, data.cover_path) ?? "/images/portrait.webp",
        };
      }
    } catch {
      // The screenshot-based demo remains available until content is connected.
    }
  }
  return fallback ?? null;
}

async function getPublishedEntries(table: string, orderColumn: string): Promise<PublicEntry[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return [];
  try {
    const { data, error } = await (supabase as SupabaseLike)
      .from(table)
      .select("*")
      .eq("status", "published")
      .order(orderColumn, { ascending: false });
    if (error || !data) return [];
    return data.map((item: Record<string, unknown>) => ({
      ...item,
      id: String(item.id),
      title: typeof item.title === "string" ? item.title : "Untitled",
      cover_path: storageUrl(supabase, typeof item.cover_path === "string" ? item.cover_path : null),
    })) as PublicEntry[];
  } catch {
    return [];
  }
}

export async function getTimelineEvents() {
  return getPublishedEntries("timeline_events", "event_date");
}

export async function getCourses() {
  return getPublishedEntries("courses", "created_at");
}

export async function getBlogPosts() {
  return getPublishedEntries("blog_posts", "published_at");
}
