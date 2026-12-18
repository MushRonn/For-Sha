"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import type { Memory, MemoryCategory } from "@/types/database";
import { memorySchema } from "@/lib/validations";

const categories: { value: MemoryCategory; label: string }[] = [
  { value: "little_things", label: "Little things" },
  { value: "conversations", label: "Conversations" },
  { value: "personality", label: "Her personality" },
  { value: "funny_moments", label: "Funny moments" },
  { value: "appreciated", label: "Things I appreciated" },
  { value: "still_remember", label: "Moments I still remember" },
];

export default function AdminMemories() {
  const [items, setItems] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Memory | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image_url: "",
    date: "",
    category: "" as string,
    published: true,
    sort_order: 0,
  });
  const configured = isSupabaseConfigured();

  const load = useCallback(async () => {
    if (!configured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: e } = await supabase
        .from("memories")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (e) throw e;
      setItems((data ?? []) as Memory[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [configured]);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: "",
      description: "",
      image_url: "",
      date: "",
      category: "",
      published: true,
      sort_order: 0,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = {
      title: form.title,
      description: form.description,
      image_url: form.image_url || null,
      date: form.date || null,
      category: (form.category || null) as MemoryCategory | null,
      published: form.published,
      sort_order: form.sort_order,
    };
    const parsed = memorySchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues.map((i) => i.message).join(", "));
      return;
    }
    try {
      const supabase = createSupabaseBrowserClient();
      if (editing) {
        const { error: e } = await supabase
          .from("memories")
          .update(parsed.data)
          .eq("id", editing.id);
        if (e) throw e;
      } else {
        const { error: e } = await supabase.from("memories").insert(parsed.data);
        if (e) throw e;
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this memory?")) return;
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: e } = await supabase.from("memories").delete().eq("id", id);
      if (e) throw e;
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const startEdit = (m: Memory) => {
    setEditing(m);
    setForm({
      title: m.title,
      description: m.description,
      image_url: m.image_url ?? "",
      date: m.date ?? "",
      category: m.category ?? "",
      published: m.published,
      sort_order: m.sort_order,
    });
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Memories</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}

      <form
        onSubmit={submit}
        className="bg-paper border border-brown/15 rounded-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="md:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Title
          </label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Image URL
          </label>
          <input
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
          >
            <option value="">None</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-brown mb-1">
            Sort order
          </label>
          <input
            type="number"
            value={form.sort_order}
            onChange={(e) =>
              setForm({ ...form, sort_order: Number(e.target.value) })
            }
            className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            id="published"
          />
          <label htmlFor="published" className="text-sm">
            Published
          </label>
        </div>
        <div className="md:col-span-2 flex gap-3">
          <Button type="submit">{editing ? "Update" : "Create"}</Button>
          {editing && (
            <Button type="button" variant="ghost" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-charcoal/60">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-charcoal/60 italic">No memories yet.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((m) => (
            <li
              key={m.id}
              className="bg-paper border border-brown/15 rounded-sm p-4 flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-serif text-lg text-charcoal">{m.title}</p>
                <p className="text-xs text-brown/70">
                  {m.published ? "Published" : "Draft"} · {m.category ?? "—"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => startEdit(m)}>
                  Edit
                </Button>
                <Button size="sm" variant="danger" onClick={() => remove(m.id)}>
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
