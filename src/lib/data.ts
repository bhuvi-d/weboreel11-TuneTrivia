export interface RoundData {
  id: number;
  title: string;
  genre: string;
  audioUrl: string;
  options: string[];
  history: string;
  vibe: string;
  color: string;
}

export const ROUNDS: RoundData[] = [
  {
    id: 1,
    title: "Classic Pulse",
    genre: "Jazz",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    options: ["Jazz", "Blues", "Classical", "Rock"],
    history: "Jazz emerged in early 20th century New Orleans, blending African rhythms, improvisation, and brass traditions. It's often called 'America's Classical Music'.",
    vibe: "Sophisticated, improvisational, and soulful.",
    color: "from-amber-500 to-orange-700"
  },
  {
    id: 2,
    title: "Global Energy",
    genre: "Afrobeat",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    options: ["Latin", "Afrobeat", "Reggaeton", "Folk"],
    history: "Afrobeat combines West African rhythms, funk, jazz, and political energy. Pioneered by Fela Kuti, it's a genre that moves both the body and the mind.",
    vibe: "High-energy, rhythmic, and culturally rich.",
    color: "from-emerald-500 to-teal-700"
  },
  {
    id: 3,
    title: "Modern Waves",
    genre: "Synthwave",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    options: ["EDM", "Lo-fi", "Hip-Hop", "Synthwave"],
    history: "Synthwave is a microgenre of electronic music that draws on the nostalgia of 1980s film soundtracks and video games, characterized by its heavy use of synthesizers.",
    vibe: "Retro-futuristic, atmospheric, and nostalgic.",
    color: "from-purple-500 to-pink-700"
  }
];
