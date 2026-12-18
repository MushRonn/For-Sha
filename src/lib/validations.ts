import { z } from "zod";

export const memoryCategoryEnum = z.enum([
  "little_things",
  "conversations",
  "personality",
  "funny_moments",
  "appreciated",
  "still_remember",
]);

export const memorySchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(2000).default(""),
  image_url: z.string().url().nullable().optional(),
  date: z.string().nullable().optional(),
  category: memoryCategoryEnum.nullable().optional(),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const timelineSchema = z.object({
  date: z.string().min(1),
  title: z.string().min(1).max(120),
  description: z.string().max(4000).default(""),
  media_url: z.string().url().nullable().optional(),
  media_type: z.enum(["image", "video"]).nullable().optional(),
  location: z.string().max(120).nullable().optional(),
  notes: z.string().max(2000).nullable().optional(),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const gallerySchema = z.object({
  image_url: z.string().url(),
  caption: z.string().max(300).nullable().optional(),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const noteSchema = z.object({
  title: z.string().min(1).max(120),
  content: z.string().min(1).max(4000),
  date: z.string().nullable().optional(),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const letterSchema = z.object({
  content: z.string().min(1).max(20000),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const settingsSchema = z.object({
  site_title: z.string().max(120).optional(),
  welcome_text: z.string().max(500).optional(),
  final_text: z.string().max(1000).optional(),
  music_url: z.string().url().nullable().optional(),
});

export type MemoryInput = z.infer<typeof memorySchema>;
export type TimelineInput = z.infer<typeof timelineSchema>;
export type GalleryInput = z.infer<typeof gallerySchema>;
export type NoteInput = z.infer<typeof noteSchema>;
export type LetterInput = z.infer<typeof letterSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
