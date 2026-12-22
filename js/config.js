/* ===== EDIT EVERYTHING HERE. Image paths are relative to index.html. ===== */
window.SITE = {
  herName: "Ayesha", yourName: "Ron J",
  startDate: "2024-01-05",            // YYYY-MM-DD: days & years calculate from this
  heroSubtitle: "Every moment, every memory, every reason I choose you.",
  hero: { image: "assets/images/hero/hero-background.jpg", video: "" }, // video e.g. "assets/images/hero/hero.mp4"
  letter: {
    heading: "To my favorite person,",
    photo: "assets/images/letter/sha.jpg",
    paragraphs: [
      "HELLO, SHA! Merry Christmas!!",
      "I know na parang hindi maganda mag reach out, pero hindi ko na talaga kaya e. Pasensya kana. Alam kong may mga ayaw kana tandaan sa ginawa kong 'to kaya sorry na agad:)"
    ]
  },
  timeline: [
    { date: "08 - 15 - 22", title: "Bestfriend moments?", text: "Remember this? HAHAHAHA sorry. Pero lam ko malungkot ka dyan at that time kaya ko sinend yan, masaya akong naging kaibigan mo ko:)", photo: "assets/images/timeline/friend.jpg" },
    { date: "ARFGH NAKALIMUTAN KOOO", title: "I MISS THIS!", text: "Nilalaro natin to non tapos ako nagpapabebe lang AHAHAHAHHA sorry, kung mas pabebe pa ko sayo non.", photo: "assets/images/timeline/pet.jpg" },
    { date: "07 - 08 - 22", title: "Remember this?", text: "Ang sabi ko gagawan ko to ng voice over na sinasabi yung \"Ma'am yes ma'am\" kaso di ko ginawa, Im sorry.", video: "assets/images/timeline/date.mp4" },
    { date: "Season 28", title: "First MG with you", text: "Thank you kase kahit malag ka, di ako ganon kagaling maglaro, nakikipaglaro and grind kaparin sa ml with me. Na appreciate ko lahat:)", photo: "assets/images/timeline/ml.jpg" },
    { date: "NAKALIMUTAN KO KELAN TOO", title: "VICTORY DANCE", text: "AHHAHAHAHAHA natapos ata natin Obby dito non tapos nagsasayaw-sayaw tayo sa music. Sorry lam ko pabigat ako sa mga obbies, pero thank you for still playing with me<3", photo: "assets/images/timeline/roblox.mp4" },
    { date: "04 - 17 - 23", title: "I LOVE THIS SO MUCH", text: "HAHAHAH I reallyyy reaalllyy love this, I love ur hand, I love everything about u, and I love you.", photo: "assets/images/timeline/Ily.jpg" },
    { date: "01 - 07 - 23", title: "An unforgettable moment for me", text: "Dito, inipon ko lakas ng loob ko para i ask ka para ligawan HAHAHAHHAHAH anlala ko sir, sorry pow", photo: "assets/images/timeline/unforgettable.jpg" }
  ],
  // size: "big" (2x2), "wide" (2x1), "tall" (1x2), "sm" (1x1)
  gallery: [
    ...Array.from({ length: 12 }, (_, i) => ({ src: `assets/images/gallery/pic${i + 1}.jpg`, size: i % 6 === 0 ? "wide" : "sm", caption: "" })),
    ...Array.from({ length: 11 }, (_, i) => ({ src: `assets/images/gallery/vid${i + 1}.mp4`, size: i % 5 === 2 ? "wide" : "sm", caption: "" }))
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
  statsNote: "You might be wondering why it says only two years. You said your familiarity with me had gone back to zero.",
  final: { image: "assets/images/final/final.jpg", video: "", text: "And every day since, I still choose you." },
  music: { file: "assets/audio/audio.mp3", title: "Kasama Kita", artist: "Toneejay", art: "assets/images/music/kasama-kita.jpg" }
};
