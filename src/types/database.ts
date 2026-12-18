export type MemoryCategory =
  | "little_things"
  | "conversations"
  | "personality"
  | "funny_moments"
  | "appreciated"
  | "still_remember";

export interface Memory {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  date: string | null;
  category: MemoryCategory | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: "image" | "video" | null;
  location: string | null;
  notes: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface PersonalNote {
  id: string;
  title: string;
  content: string;
  date: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Letter {
  id: string;
  content: string;
  updated_at: string;
}

export interface SiteSetting {
  key: string;
  value: unknown;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  role: "admin" | "viewer";
  created_at: string;
  updated_at: string;
}

export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile> & { id: string; email: string }; Update: Partial<Profile>; Relationships: [] };
      memories: { Row: Memory; Insert: Partial<Memory> & { title: string }; Update: Partial<Memory>; Relationships: [] };
      timeline_entries: { Row: TimelineEntry; Insert: Partial<TimelineEntry> & { date: string; title: string }; Update: Partial<TimelineEntry>; Relationships: [] };
      gallery_items: { Row: GalleryItem; Insert: Partial<GalleryItem> & { image_url: string }; Update: Partial<GalleryItem>; Relationships: [] };
      personal_notes: { Row: PersonalNote; Insert: Partial<PersonalNote> & { title: string; content: string }; Update: Partial<PersonalNote>; Relationships: [] };
      letters: { Row: Letter; Insert: Partial<Letter> & { content: string }; Update: Partial<Letter>; Relationships: [] };
      site_settings: { Row: SiteSetting; Insert: SiteSetting; Update: Partial<SiteSetting>; Relationships: [] };
    };
    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};
