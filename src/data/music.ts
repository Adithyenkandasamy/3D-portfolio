export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  audioSrc: string;
  coverImage?: string;
}

export const PLAYLIST: MusicTrack[] = [
  {
    id: "track-01",
    title: "After Hours",
    artist: "The Weeknd",
    album: "After Hours",
    audioSrc: encodeURI("/assets/music/After Hours - The Weeknd.mp3"),
    coverImage: encodeURI("/assets/music/covers/afterhours.jpg"),
  },
  {
    id: "track-02",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    audioSrc: encodeURI("/assets/music/The Weeknd - Blinding Lights (Official Video)-trim.mp3"),
    coverImage: encodeURI("/assets/music/covers/blinding lights.jpg"),
  },
  {
    id: "track-03",
    title: "São Paulo",
    artist: "The Weeknd feat. Anitta",
    album: "Hurry Up Tomorrow",
    audioSrc: encodeURI("/assets/music/The Weeknd - São Paulo feat. Anitta (Official Audio).mp3"),
    coverImage: encodeURI("/assets/music/covers/saopalo.jpg"),
  },
];
