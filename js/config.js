/* ===== EDIT EVERYTHING HERE. Image paths are relative to index.html. ===== */
window.SITE = {
  herName: "[HER NAME]", yourName: "[YOUR NAME]",
  startDate: "2022-08-01",            // YYYY-MM-DD: days & years calculate from this
  heroSubtitle: "Every moment, every memory, every reason I choose you.",
  hero: { image: "assets/images/hero/hero-background.jpg", video: "" }, // video e.g. "assets/images/hero/hero.mp4"
  letter: {
    heading: "To my favorite person,",
    photo: "assets/images/letter/letter-photo.jpg",
    paragraphs: [
      "Write your letter here. Each line of text in this list becomes its own paragraph.",
      "Tell her what you remember, what you're grateful for, and what you still want to do together."
    ]
  },
  timeline: [
    { date: "Month Year", title: "When we first met", text: "Describe the moment in your own words.", photo: "assets/images/timeline/01-first-met.jpg" },
    { date: "Month Year", title: "Our first conversation", text: "What did you talk about?", photo: "assets/images/timeline/02-first-conversation.jpg" },
    { date: "Month Year", title: "Our first date", text: "Where did you go, and what do you remember?", photo: "assets/images/timeline/03-first-date.jpg" },
    { date: "Month Year", title: "Our first photograph", text: "The picture that started the collection.", photo: "assets/images/timeline/04-first-photo.jpg" },
    { date: "Month Year", title: "Our first anniversary", text: "How you celebrated.", photo: "assets/images/timeline/05-first-anniversary.jpg" },
    { date: "Month Year", title: "Our favorite trip", text: "Where you went and what made it special.", photo: "assets/images/timeline/06-favorite-trip.jpg" },
    { date: "Month Year", title: "An unforgettable moment", text: "The one you both still talk about.", photo: "assets/images/timeline/07-unforgettable.jpg" }
  ],
  // size: "big" (2x2), "wide" (2x1), "tall" (1x2), "sm" (1x1)
  gallery: [
    { src: "assets/images/gallery/gallery-01.jpg", size: "big",  caption: "Caption (optional)" },
    { src: "assets/images/gallery/gallery-02.jpg", size: "tall", caption: "" },
    { src: "assets/images/gallery/gallery-03.jpg", size: "sm",   caption: "" },
    { src: "assets/images/gallery/gallery-04.jpg", size: "wide", caption: "" },
    { src: "assets/images/gallery/gallery-05.jpg", size: "sm",   caption: "" },
    { src: "assets/images/gallery/gallery-06.jpg", size: "sm",   caption: "" },
    { src: "assets/images/gallery/gallery-07.jpg", size: "wide", caption: "" }
  ],
  quote: { text: "You are my favorite hello and my hardest goodbye.", by: "— Something I mean every day" },
  cinematic: { image: "assets/images/cinematic/cinematic-memory.jpg", video: "",
    title: "This is still my favorite view.", text: "And it has nothing to do with the sunset." },
  stats: [
    { value: "days", label: "days together" },          // "days" = automatic
    { value: 0,      label: "trips taken" },            // type your own number
    { value: "years", label: "years & counting" },      // "years" = automatic
    { value: "∞",    label: "reasons I choose you" }
  ],
  final: { image: "assets/images/final/final-background.jpg", video: "", text: "And every day since, I still choose you." },
  music: { file: "assets/audio/our-song.mp3", title: "Kasama Kita", artist: "Toneejay", art: "assets/images/music/kasama-kita.jpg" }
};
