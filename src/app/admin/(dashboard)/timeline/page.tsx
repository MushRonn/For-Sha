"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import type { TimelineEntry } from "@/types/database";
import { timelineSchema } from "@/lib/validations";

export default function AdminTimeline() {
  const [items, setItems] = useState<TimelineEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<TimelineEntry | null>(null);
  const [form, setForm] = useState({
    date: "",
    title: "",
    description: "",
    media_url: "",
    media_type: "" as string,
    location: "",
    notes: "",
    published: true,
    sort_order: 0,
  });
  const configured = isSupabaseConfigured();

  const load = useCallback(async () => {
    if (!configured) { setLoading(false); return; }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: e } = await supabase
        .from("timeline_entries")
        .select("*")
        .order("date", { ascending: true });
      if (e) throw e;
      setItems((data ?? []) as TimelineEntry[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [configured]);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => {
    setEditing(null);
    setForm({ date: "", title: "", description: "", media_url: "", media_type: "", location: "", notes: "", published: true, sort_order: 0 });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = {
      date: form.date,
      title: form.title,
      description: form.description,
      media_url: form.media_url || null,
      media_type: (form.media_type || null) as "image" | "video" | null,
      location: form.location || null,
      notes: form.notes || null,
      published: form.published,
      sort_order: form.sort_order,
    };
    const parsed = timelineSchema.safeParse(payload);
    if (!parsed.success) { setError(parsed.error.issues.map((i) => i.message).join(", ")); return; }
    try {
      const supabase = createSupabaseBrowserClient();
      if (editing) {
        const { error: e } = await supabase.from("timeline_entries").update(parsed.data).eq("id", editing.id);
        if (e) throw e;
      } else {
        const { error: e } = await supabase.from("timeline_entries").insert(parsed.data);
        if (e) throw e;
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this entry?")) return;
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.from("timeline_entries").delete().eq("id", id);
      if (e) throw e;
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const startEdit = (t: TimelineEntry) => {
    setEditing(t);
    setForm({
      date: t.date,
      title: t.title,
      description: t.description,
      media_url: t.media_url ?? "",
      media_type: t.media_type ?? "",
      location: t.location ?? "",
      notes: t.notes ?? "",
      published: t.published,
      sort_order: t.sort_order,
    });
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Timeline</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}
      <form onSubmit={submit} className="bg-paper border border-brown/15 rounded-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Date</label>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" required />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Media URL</label>
          <input value={form.media_url} onChange={(e) => setForm({ ...form, media_url: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Media type</label>
          <select value={form.media_type} onChange={(e) => setForm({ ...form, media_type: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm">
            <option value="">None</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Location</label>
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Sort order</label>
          <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Notes</label>
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} id="published" />
          <label htmlFor="published" className="text-sm">Published</label>
        </div>
        <div className="md:col-span-2 flex gap-3">
          <Button type="submit">{editing ? "Update" : "Create"}</Button>
          {editing && <Button type="button" variant="ghost" onClick={resetForm}>Cancel</Button>}
        </div>
      </form>

      {loading ? <p className="text-charcoal/60">Loading...</p> : items.length === 0 ? <p className="text-charcoal/60 italic">No entries yet.</p> : (
        <ul className="space-y-3">
          {items.map((t) => (
            <li key={t.id} className="bg-paper border border-brown/15 rounded-sm p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg text-charcoal">{t.title}</p>
                <p className="text-xs text-brown/70">{t.date} · {t.published ? "Published" : "Draft"}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => startEdit(t)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => remove(t.id)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
