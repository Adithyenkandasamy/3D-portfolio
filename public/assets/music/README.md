# Music Assets — Sticker Music Player

Place your personal audio tracks (`.mp3`, `.wav`, `.ogg`) and optional album cover artwork here.

## Directory Structure

```text
public/assets/music/
├── README.md
├── track-01.mp3
├── track-02.mp3
└── covers/
    ├── track-01.jpg
    └── track-02.jpg
```

## How to Register Tracks

Edit `src/data/music.ts` and add entries to `PLAYLIST`:

```ts
{
  id: "track-01",
  title: "Blinding Lights",
  artist: "The Weeknd",
  album: "After Hours",
  audioSrc: "/assets/music/track-01.mp3",
  coverImage: "/assets/music/covers/track-01.jpg",
}
```

- Keep `audioSrc` pointing to `/assets/music/<filename>.mp3`.
- `coverImage` is optional; if omitted, the miniature vinyl record displays the central emblem label.
- Missing audio files are handled gracefully in the UI without console errors.
