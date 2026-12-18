"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import type { GalleryItem } from "@/types/database";
import { gallerySchema } from "@/lib/validations";

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [published, setPublished] = useState(true);
  const [uploading, setUploading] = useState(false);
  const configured = isSupabaseConfigured();

  const load = useCallback(async () => {
    if (!configured) { setLoading(false); return; }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: e } = await supabase
        .from("gallery_items")
        .select("*")
        .order("sort_order", { ascending: true });
      if (e) throw e;
      setItems((data ?? []) as GalleryItem[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [configured]);

  useEffect(() => { load(); }, [load]);

  const uploadFile = async (file: File) => {
    if (!configured) return;
    setUploading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("media")
        .upload(path, file, { cacheControl: "3600", upsert: false });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from("media").getPublicUrl(path);
      setImageUrl(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = { image_url: imageUrl, caption: caption || null, published, sort_order: items.length };
    const parsed = gallerySchema.safeParse(payload);
    if (!parsed.success) { setError(parsed.error.issues.map((i) => i.message).join(", ")); return; }
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.from("gallery_items").insert(parsed.data);
      if (e) throw e;
      setCaption("");
      setImageUrl("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const remove = async (id: string, url: string) => {
    if (!confirm("Delete this image?")) return;
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.from("gallery_items").delete().eq("id", id);
      if (e) throw e;
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const togglePublished = async (g: GalleryItem) => {
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.from("gallery_items").update({ published: !g.published }).eq("id", g.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Gallery</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}

      <form onSubmit={submit} className="bg-paper border border-brown/15 rounded-sm p-6 mb-8 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Upload image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadFile(f);
            }}
            className="text-sm"
          />
          {uploading && <p className="text-xs text-brown mt-1">Uploading...</p>}
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Or image URL</label>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Caption</label>
          <input value={caption} onChange={(e) => setCaption(e.target.value)} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} id="published" />
          <label htmlFor="published" className="text-sm">Published</label>
        </div>
        <Button type="submit" disabled={!imageUrl}>Add to gallery</Button>
      </form>

      {loading ? <p className="text-charcoal/60">Loading...</p> : items.length === 0 ? <p className="text-charcoal/60 italic">No images yet.</p> : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((g) => (
            <div key={g.id} className="relative group">
              <img src={g.image_url} alt={g.caption ?? ""} className="w-full aspect-square object-cover rounded-sm border border-brown/15" />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <Button size="sm" variant="secondary" onClick={() => togglePublished(g)}>
                  {g.published ? "Unpublish" : "Publish"}
                </Button>
                <Button size="sm" variant="danger" onClick={() => remove(g.id, g.image_url)}>
                  Delete
                </Button>
              </div>
              {g.caption && <p className="text-xs text-brown mt-1 truncate">{g.caption}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
