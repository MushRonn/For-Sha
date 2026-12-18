export const SITE = {
  title: "Somewhere in My Memories",
  description:
    "A quiet digital letter and scrapbook of memories, gratitude, and things left unsaid.",
  footer: "Made with care. No expectations.",
};

export const WELCOME = {
  eyebrow: "A quiet letter",
  heading: "Some memories\nnever really leave.",
  subheading:
    "A small collection of moments, gratitude, and things I never quite found the words to say.",
  cta: "Open the memories",
  ctaHint: "Scroll down",
};

export const SECTIONS = {
  memories: { eyebrow: "Little things", heading: "Little things I remember" },
  timeline: { eyebrow: "Our timeline", heading: "Our timeline" },
  gallery: { eyebrow: "Memory gallery", heading: "Memory gallery" },
  notes: { eyebrow: "Things I never said", heading: "Things I never said" },
  letter: { eyebrow: "The letter", heading: "The letter" },
  final: {
    lineOne:
      "Some people become part of our story, even when they aren&apos;t part of our everyday lives anymore.",
    lineTwo: "Thank you for being part of mine.",
  },
};

export const CATEGORY_LABELS: Record<string, string> = {
  little_things: "Little things",
  conversations: "Conversations",
  personality: "Her personality",
  funny_moments: "Funny moments",
  appreciated: "Things I appreciated",
  still_remember: "Moments I still remember",
};

export const EMPTY_STATES = {
  memories: "Some memories are still being written.",
  timeline: "The timeline is still being written.",
  gallery: "The gallery is still being filled.",
  notes: "Some words are still finding their way out.",
};

export const LETTER = {
  envelopeLabel: "For you",
  openButton: "Open the letter",
  closeButton: "Close letter",
  fallback: `Hey.

I don't really know how to start this, but I wanted to make something that could hold the things I never properly said.

I just want to thank you.

Thank you for the conversations, the laughter, the little moments, and the time you allowed me to share with you.

There are things that might seem ordinary to other people but somehow stayed with me. Little details, random conversations, and moments that I still find myself remembering.

I don't know where life will take us, and I don't want this message to make you feel like you owe me anything.

I just wanted you to know that you mattered to me.

And honestly, I miss you.

I hope life has been treating you kindly. I hope you're happy, growing, and finding beautiful reasons to smile.

Whatever happens from here, thank you for becoming a memory that I will always appreciate.`,
};

export const DEFAULT_LETTER = LETTER.fallback;
