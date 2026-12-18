"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import { letterSchema } from "@/lib/validations";

export default function AdminLetter() {
  const [content, setContent] = useState("");
  const [id, setId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    if (!configured) { setLoading(false); return; }
    (async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error: e } = await supabase.from("letters").select("*").limit(1).maybeSingle();
        if (e) throw e;
        if (data) {
          setId(data.id);
          setContent(data.content);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [configured]);

  const save = async () => {
    setError(null);
    const parsed = letterSchema.safeParse({ content });
    if (!parsed.success) { setError(parsed.error.issues.map((i) => i.message).join(", ")); return; }
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      if (id) {
        const { error: e } = await supabase.from("letters").update({ content: parsed.data.content }).eq("id", id);
        if (e) throw e;
      } else {
        const { data, error: e } = await supabase.from("letters").insert({ content: parsed.data.content }).select().single();
        if (e) throw e;
        if (data) setId(data.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">The Letter</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}
      {loading ? <p className="text-charcoal/60">Loading...</p> : (
        <>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
            className="w-full px-4 py-3 border border-brown/20 bg-ivory rounded-sm text-sm font-hand text-lg leading-relaxed"
          />
          <div className="mt-4">
            <Button onClick={save} disabled={saving}>
              {saving ? "Saving..." : "Save letter"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
