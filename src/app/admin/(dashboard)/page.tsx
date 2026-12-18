import { isSupabaseConfigured } from "@/lib/utils";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function counts() {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const tables = ["memories", "timeline_entries", "gallery_items", "personal_notes"] as const;
    const results: Record<string, number> = {};
    for (const t of tables) {
      const { count } = await supabase.from(t).select("*", { count: "exact", head: true });
      results[t] = count ?? 0;
    }
    return results;
  } catch {
    return null;
  }
}

export default async function AdminDashboard() {
  const c = await counts();
  return (
    <div>
      <h1 className="font-serif text-4xl text-charcoal mb-2">Dashboard</h1>
      <p className="text-charcoal/60 mb-8">
        Manage the memories, timeline, gallery, notes, and letter.
      </p>
      {!c && (
        <p className="text-rose text-sm">
          Supabase is not configured. Add env vars to enable data.
        </p>
      )}
      {c && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(c).map(([k, v]) => (
            <div
              key={k}
              className="bg-paper border border-brown/15 rounded-sm p-6"
            >
              <p className="text-xs uppercase tracking-widest text-brown mb-1">
                {k.replace("_", " ")}
              </p>
              <p className="font-serif text-3xl text-charcoal">{v}</p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { href: "/admin/memories", label: "Manage memories" },
          { href: "/admin/timeline", label: "Manage timeline" },
          { href: "/admin/gallery", label: "Manage gallery" },
          { href: "/admin/notes", label: "Manage notes" },
          { href: "/admin/letter", label: "Edit letter" },
          { href: "/admin/settings", label: "Settings" },
        ].map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="bg-paper border border-brown/15 rounded-sm p-5 hover:bg-ivory-deep transition-colors text-charcoal"
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
