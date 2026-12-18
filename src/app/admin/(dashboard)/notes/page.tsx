"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import type { PersonalNote } from "@/types/database";
import { noteSchema } from "@/lib/validations";

export default function AdminNotes() {
  const [items, setItems] = useState<PersonalNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<PersonalNote | null>(null);
  const [form, setForm] = useState({ title: "", content: "", date: "", published: true, sort_order: 0 });
  const configured = isSupabaseConfigured();

  const load = useCallback(async () => {
    if (!configured) { setLoading(false); return; }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: e } = await supabase.from("personal_notes").select("*").order("sort_order", { ascending: true });
      if (e) throw e;
      setItems((data ?? []) as PersonalNote[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [configured]);

  useEffect(() => { load(); }, [load]);

  const resetForm = () => { setEditing(null); setForm({ title: "", content: "", date: "", published: true, sort_order: 0 }); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = { title: form.title, content: form.content, date: form.date || null, published: form.published, sort_order: form.sort_order };
    const parsed = noteSchema.safeParse(payload);
    if (!parsed.success) { setError(parsed.error.issues.map((i) => i.message).join(", ")); return; }
    try {
      const supabase = createSupabaseBrowserClient();
      if (editing) {
        const { error: e } = await supabase.from("personal_notes").update(parsed.data).eq("id", editing.id);
        if (e) throw e;
      } else {
        const { error: e } = await supabase.from("personal_notes").insert(parsed.data);
        if (e) throw e;
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this note?")) return;
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.from("personal_notes").delete().eq("id", id);
      if (e) throw e;
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const startEdit = (n: PersonalNote) => {
    setEditing(n);
    setForm({ title: n.title, content: n.content, date: n.date ?? "", published: n.published, sort_order: n.sort_order });
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Notes</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}
      <form onSubmit={submit} className="bg-paper border border-brown/15 rounded-sm p-6 mb-8 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" required />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">Content</label>
          <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Date</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Sort order</label>
            <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} id="published" />
          <label htmlFor="published" className="text-sm">Published</label>
        </div>
        <div className="flex gap-3">
          <Button type="submit">{editing ? "Update" : "Create"}</Button>
          {editing && <Button type="button" variant="ghost" onClick={resetForm}>Cancel</Button>}
        </div>
      </form>

      {loading ? <p className="text-charcoal/60">Loading...</p> : items.length === 0 ? <p className="text-charcoal/60 italic">No notes yet.</p> : (
        <ul className="space-y-3">
          {items.map((n) => (
            <li key={n.id} className="bg-paper border border-brown/15 rounded-sm p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg text-charcoal">{n.title}</p>
                <p className="text-xs text-brown/70">{n.published ? "Published" : "Draft"}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => startEdit(n)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => remove(n.id)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
