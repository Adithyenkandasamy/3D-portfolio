"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { LayoutGroup } from "framer-motion";
import { PLAYLIST, type MusicTrack } from "@/data/music";

interface MusicContextValue {
  tracks: MusicTrack[];
  currentTrack: MusicTrack;
  trackIndex: number;
  isPlaying: boolean;
  isMinimized: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  audioError: boolean;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
  setMinimized: (minimized: boolean) => void;
  setVolume: (vol: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusicPlayer(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusicPlayer must be used within MusicPlaybackController");
  }
  return ctx;
}

export function MusicPlaybackController({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [audioError, setAudioError] = useState(false);

  const currentTrack = PLAYLIST[trackIndex] ?? PLAYLIST[0];

  // Create single persistent HTMLAudioElement
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = 0.75;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setAudioError(false);
    };
    const onEnded = () => {
      setTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    };
    const onError = () => {
      setIsPlaying(false);
      setAudioError(true);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  // Load new track source when trackIndex changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const wasPlaying = isPlaying;
    audio.src = currentTrack.audioSrc;
    audio.load();

    if (wasPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        setAudioError(true);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex, currentTrack?.audioSrc]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (!audio.src || audio.src.endsWith("/")) {
      audio.src = currentTrack.audioSrc;
    }
    audio
      .play()
      .then(() => {
        setAudioError(false);
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioError(true);
      });
  }, [isPlaying, currentTrack]);

  const nextTrack = useCallback(() => {
    setAudioError(false);
    setCurrentTime(0);
    setTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  }, []);

  const prevTrack = useCallback(() => {
    setAudioError(false);
    setCurrentTime(0);
    setTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  }, []);

  const selectTrack = useCallback((index: number) => {
    if (index < 0 || index >= PLAYLIST.length) return;
    setAudioError(false);
    setCurrentTime(0);
    setTrackIndex(index);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  return (
    <MusicContext.Provider
      value={{
        tracks: PLAYLIST,
        currentTrack,
        trackIndex,
        isPlaying,
        isMinimized,
        currentTime,
        duration,
        volume,
        audioError,
        togglePlay,
        nextTrack,
        prevTrack,
        selectTrack,
        setMinimized: setIsMinimized,
        setVolume,
      }}
    >
      <LayoutGroup>{children}</LayoutGroup>
    </MusicContext.Provider>
  );
}
