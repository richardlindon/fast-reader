import { useRef, useState, useCallback, useEffect } from 'react';
import styles from './Reader.module.css';

interface ReaderProps {
  words: string[];
  currentIndex: number;
  isPlaying: boolean;
  fontSize: number;
  showContext: boolean;
  onSeek: (index: number) => void;
  onSeekStart: () => void;
  onSeekEnd: () => void;
}

function splitAtOrp(word: string): { before: string; orp: string; after: string } {
  if (!word) return { before: '', orp: '', after: '' };
  const i = Math.floor((word.length - 1) / 2);
  return { before: word.slice(0, i), orp: word[i], after: word.slice(i + 1) };
}

export function Reader({ words, currentIndex, isPlaying, fontSize, showContext, onSeek, onSeekStart, onSeekEnd }: ReaderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef(words);
  const [hoverPct, setHoverPct] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => { wordsRef.current = words; }, [words]);

  const pctFromClientX = useCallback((clientX: number): number => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  }, []);

  const indexFromPct = useCallback((pct: number): number => {
    const len = wordsRef.current.length;
    return len <= 1 ? 0 : Math.round(pct * (len - 1));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (words.length === 0) return;
    e.preventDefault();

    onSeekStart();
    const pct = pctFromClientX(e.clientX);
    setHoverPct(pct * 100);
    onSeek(indexFromPct(pct));
    setDragging(true);

    const onMove = (ev: MouseEvent) => {
      const p = pctFromClientX(ev.clientX);
      setHoverPct(p * 100);
      onSeek(indexFromPct(p));
    };
    const onUp = () => {
      setDragging(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      onSeekEnd();
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [words.length, pctFromClientX, indexFromPct, onSeek, onSeekStart, onSeekEnd]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging) setHoverPct(pctFromClientX(e.clientX) * 100);
  }, [dragging, pctFromClientX]);

  const handleMouseLeave = useCallback(() => {
    if (!dragging) setHoverPct(null);
  }, [dragging]);

  if (words.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>⚡</div>
        <p className={styles.emptyTitle}>No text loaded</p>
        <p className={styles.emptyHint}>Select a text from the sidebar or add a new one to begin.</p>
      </div>
    );
  }

  const prevWord = currentIndex > 0 ? words[currentIndex - 1] : null;
  const currentWord = words[currentIndex] ?? '';
  const nextWord = currentIndex < words.length - 1 ? words[currentIndex + 1] : null;
  const progress = words.length > 1 ? (currentIndex / (words.length - 1)) * 100 : 0;
  const hoveredIndex = hoverPct !== null ? indexFromPct(hoverPct / 100) : null;

  const { before, orp, after } = splitAtOrp(currentWord);

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.stage} ${isPlaying ? styles.playing : ''}`}>
        <div className={styles.orpRow} style={{ fontSize }}>
          <span className={styles.orpBefore}>{before}</span>
          <span className={styles.orpChar}>{orp}</span>
          <span className={styles.orpAfter}>{after}</span>
        </div>

        {showContext && (
          <div className={styles.contextRow}>
            <span className={styles.contextPrev}>{prevWord ?? ''}</span>
            <span className={styles.contextDot}>·</span>
            <span className={styles.contextNext}>{nextWord ?? ''}</span>
          </div>
        )}
      </div>

      <div className={styles.meta}>
        <span className={styles.counter}>{currentIndex + 1} / {words.length}</span>
      </div>

      <div
        ref={trackRef}
        className={`${styles.progressTrack} ${dragging ? styles.dragging : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={words.length - 1}
        aria-valuenow={currentIndex}
        aria-label="Reading position"
      >
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%`, transition: dragging ? 'none' : undefined }}
        />

        {hoverPct !== null && (
          <div className={styles.scrubber} style={{ left: `${hoverPct}%` }}>
            <div className={styles.scrubberTooltip}>
              {hoveredIndex !== null ? hoveredIndex + 1 : ''}
            </div>
            <div className={styles.scrubberThumb} />
          </div>
        )}
      </div>
    </div>
  );
}
