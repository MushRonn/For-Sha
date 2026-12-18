import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/memories", label: "Memories" },
  { href: "/admin/timeline", label: "Timeline" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/notes", label: "Notes" },
  { href: "/admin/letter", label: "Letter" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) redirect("/admin/login");
    } catch {
      redirect("/admin/login");
    }
  } else {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen flex bg-ivory">
      <aside className="w-60 border-r border-brown/10 bg-paper p-6 hidden md:block">
        <p className="font-serif text-xl text-charcoal mb-8">Admin</p>
        <ul className="space-y-2 text-sm">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="block px-3 py-2 rounded-sm text-charcoal/80 hover:bg-ivory-deep hover:text-charcoal"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <form action="/api/admin/logout" method="post" className="mt-10">
          <button className="text-xs text-brown hover:text-charcoal">
            Sign out
          </button>
        </form>
      </aside>
      <main className="flex-1 p-6 md:p-10 overflow-x-auto">{children}</main>
    </div>
  );
}
