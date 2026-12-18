import { isSupabaseConfigured } from "@/lib/utils";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SAMPLE_GALLERY } from "@/lib/sample-data";
import type {
  Memory,
  TimelineEntry,
  GalleryItem,
  PersonalNote,
  Letter,
} from "@/types/database";

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!isSupabaseConfigured()) return fallback;
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function getPublishedMemories(): Promise<Memory[]> {
  return safe(async () => {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("memories")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Memory[];
  }, []);
}

export async function getPublishedTimeline(): Promise<TimelineEntry[]> {
  return safe(async () => {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("timeline_entries")
      .select("*")
      .eq("published", true)
      .order("date", { ascending: true });
    if (error) throw error;
    return (data ?? []) as TimelineEntry[];
  }, []);
}

export async function getPublishedGallery(): Promise<GalleryItem[]> {
  return safe(async () => {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as GalleryItem[];
  }, SAMPLE_GALLERY);
}

export async function getPublishedNotes(): Promise<PersonalNote[]> {
  return safe(async () => {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("personal_notes")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as PersonalNote[];
  }, []);
}

export async function getLetter(): Promise<Letter | null> {
  return safe(async () => {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("letters")
      .select("*")
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    return (data ?? null) as Letter | null;
  }, null);
}

