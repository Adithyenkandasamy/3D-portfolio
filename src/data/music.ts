export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  audioSrc: string;
  coverImage?: string;
}

/**
 * Add your own MP3 files under public/assets/music/ and register them here.
 * See public/assets/music/README.md for details.
 */
export const PLAYLIST: MusicTrack[] = [
  {
    id: "track-01",
    title: "After Hours",
    artist: "The Weeknd",
    album: "After Hours",
    audioSrc: "/assets/music/track-01.mp3",
    coverImage: "/assets/music/covers/track-01.jpg",
  },
  {
    id: "track-02",
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    audioSrc: "/assets/music/track-02.mp3",
    coverImage: "/assets/music/covers/track-02.jpg",
  },
];
