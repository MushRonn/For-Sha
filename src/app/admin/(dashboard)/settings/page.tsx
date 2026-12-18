"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/utils";
import { settingsSchema } from "@/lib/validations";

type Settings = { site_title: string; welcome_text: string; final_text: string; music_url: string };

export default function AdminSettings() {
  const [s, setS] = useState<Settings>({ site_title: "", welcome_text: "", final_text: "", music_url: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    if (!configured) { setLoading(false); return; }
    (async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error: e } = await supabase.from("site_settings").select("*");
        if (e) throw e;
        const map: Record<string, unknown> = {};
        (data ?? []).forEach((r: { key: string; value: unknown }) => {
          map[r.key] = r.value;
        });
        setS({
          site_title: String(map.site_title ?? ""),
          welcome_text: String(map.welcome_text ?? ""),
          final_text: String(map.final_text ?? ""),
          music_url: String(map.music_url ?? ""),
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [configured]);

  const save = async () => {
    setError(null);
    const parsed = settingsSchema.safeParse({
      site_title: s.site_title || undefined,
      welcome_text: s.welcome_text || undefined,
      final_text: s.final_text || undefined,
      music_url: s.music_url || null,
    });
    if (!parsed.success) { setError(parsed.error.issues.map((i) => i.message).join(", ")); return; }
    setSaving(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const entries = Object.entries(parsed.data) as [string, unknown][];
      for (const [key, value] of entries) {
        const { data: existing } = await supabase
          .from("site_settings")
          .select("key")
          .eq("key", key)
          .maybeSingle();
        if (existing) {
          await supabase.from("site_settings").update({ value }).eq("key", key);
        } else {
          await supabase.from("site_settings").insert({ key, value });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-6">Settings</h1>
      {error && <p className="text-rose text-sm mb-4">{error}</p>}
      {loading ? <p className="text-charcoal/60">Loading...</p> : (
        <div className="bg-paper border border-brown/15 rounded-sm p-6 space-y-4 max-w-2xl">
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Site title</label>
            <input value={s.site_title} onChange={(e) => setS({ ...s, site_title: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Welcome text</label>
            <textarea value={s.welcome_text} onChange={(e) => setS({ ...s, welcome_text: e.target.value })} rows={3} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Final text</label>
            <textarea value={s.final_text} onChange={(e) => setS({ ...s, final_text: e.target.value })} rows={3} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-brown mb-1">Music URL</label>
            <input value={s.music_url} onChange={(e) => setS({ ...s, music_url: e.target.value })} className="w-full px-3 py-2 border border-brown/20 bg-ivory rounded-sm text-sm" />
          </div>
          <Button onClick={save} disabled={saving}>{saving ? "Saving..." : "Save settings"}</Button>
        </div>
      )}
    </div>
  );
}
