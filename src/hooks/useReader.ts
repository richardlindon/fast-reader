import { useState, useEffect, useRef, useCallback } from "react";

// Sentence-end: punctuation optionally followed by closing quotes/brackets
function isSentenceEnd(word: string): boolean {
  return /[.!?…]['")\]»]*$/.test(word);
}

// Multiplier applied to the base interval for sentence-ending words
const SENTENCE_PAUSE_MULTIPLIER = 3;

export function useReader(
  words: string[],
  wpm: number,
  pauseSentences: boolean,
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const wordsLenRef = useRef(words.length);

  useEffect(() => {
    wordsLenRef.current = words.length;
  }, [words.length]);

  // Per-word timeout: fires once, advances index, then re-runs for the next word.
  // Variable delay lets sentence-ending words linger longer.
  useEffect(() => {
    if (!isPlaying || words.length === 0) return;

    const word = words[currentIndex] ?? "";
    const baseMs = Math.round(60000 / wpm);
    const ms =
      pauseSentences && isSentenceEnd(word)
        ? Math.round(baseMs * SENTENCE_PAUSE_MULTIPLIER)
        : baseMs;

    const id = setTimeout(() => {
      setCurrentIndex((prev) => {
        if (prev >= wordsLenRef.current - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, ms);

    return () => clearTimeout(id);
  }, [isPlaying, currentIndex, wpm, pauseSentences, words]);

  const play  = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const toggle = useCallback(() => setIsPlaying((p) => !p), []);

  // Rewind without touching isPlaying — timeout engine reschedules from new index automatically
  const goBack = useCallback((n: number) => {
    setCurrentIndex((prev) => Math.max(0, prev - n));
  }, []);

  // Seek to an arbitrary index without touching isPlaying (caller manages pause/resume)
  const seek = useCallback((index: number) => {
    setCurrentIndex(Math.max(0, Math.min(index, wordsLenRef.current - 1)));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(0);
  }, []);

  const jumpTo = useCallback((index: number, len?: number) => {
    setIsPlaying(false);
    setCurrentIndex(
      Math.max(0, Math.min(index, (len ?? wordsLenRef.current) - 1)),
    );
  }, []);

  return {
    currentIndex,
    isPlaying,
    play,
    pause,
    toggle,
    seek,
    goBack10: () => goBack(10),
    goBack50: () => goBack(50),
    reset,
    jumpTo,
  };
}
