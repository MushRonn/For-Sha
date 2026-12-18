import {
  getPublishedMemories,
  getPublishedTimeline,
  getPublishedGallery,
  getPublishedNotes,
  getLetter,
} from "@/lib/data";
import { SECTIONS } from "@/lib/content";
import { Navbar } from "@/components/public/Navbar";
import { Welcome } from "@/components/public/Welcome";
import { Memories } from "@/components/public/Memories";
import { Timeline } from "@/components/public/Timeline";
import { Gallery } from "@/components/public/Gallery";
import { Notes } from "@/components/public/Notes";
import { Letter } from "@/components/public/Letter";
import { Final } from "@/components/public/Final";
import { Footer } from "@/components/public/Footer";
import { SectionDivider } from "@/components/public/SectionDivider";
import { AudioPlayer } from "@/components/public/AudioPlayer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [memories, timeline, gallery, notes, letter] = await Promise.all([
    getPublishedMemories(),
    getPublishedTimeline(),
    getPublishedGallery(),
    getPublishedNotes(),
    getLetter(),
  ]);

  let musicUrl: string | null = null;
  try {
    const { createSupabaseServerClient } = await import("@/lib/supabase/server");
    const { isSupabaseConfigured } = await import("@/lib/utils");
    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "music_url")
        .maybeSingle();
      musicUrl = (typeof data?.value === "string" ? data.value : null) || null;
    }
  } catch {
    musicUrl = null;
  }

  return (
    <>
      <a href="#welcome" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main className="pt-16">
        <Welcome />
        <section id="memories" className="py-24 px-6 max-w-6xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="section-eyebrow">{SECTIONS.memories.eyebrow}</p>
            <h2 className="section-heading">{SECTIONS.memories.heading}</h2>
          </header>
          <Memories memories={memories} />
        </section>
        <SectionDivider />
        <section id="timeline" className="py-24 px-6 max-w-6xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="section-eyebrow">{SECTIONS.timeline.eyebrow}</p>
            <h2 className="section-heading">{SECTIONS.timeline.heading}</h2>
          </header>
          <Timeline entries={timeline} />
        </section>
        <SectionDivider />
        <section id="gallery" className="py-24 px-6 max-w-6xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="section-eyebrow">{SECTIONS.gallery.eyebrow}</p>
            <h2 className="section-heading">{SECTIONS.gallery.heading}</h2>
          </header>
          <Gallery items={gallery} />
        </section>
        <SectionDivider />
        <section id="notes" className="py-24 px-6 max-w-6xl mx-auto">
          <header className="mb-16 max-w-2xl">
            <p className="section-eyebrow">{SECTIONS.notes.eyebrow}</p>
            <h2 className="section-heading">{SECTIONS.notes.heading}</h2>
          </header>
          <Notes notes={notes} />
        </section>
        <SectionDivider />
        <section id="letter" className="py-24 px-6 max-w-3xl mx-auto">
          <header className="mb-16 max-w-2xl mx-auto text-center">
            <p className="section-eyebrow">{SECTIONS.letter.eyebrow}</p>
            <h2 className="section-heading">{SECTIONS.letter.heading}</h2>
          </header>
          <Letter letter={letter} />
        </section>
        <Final />
      </main>
      <Footer />
      <AudioPlayer src={musicUrl} />
    </>
  );
}
