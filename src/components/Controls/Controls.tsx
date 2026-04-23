import { useState, useEffect } from "react";
import { SPEED_PRESETS, Settings } from "../../types";
import { IconButton } from "../ui/IconButton/IconButton";
import styles from "./Controls.module.css";

interface ControlsProps {
  isPlaying: boolean;
  hasText: boolean;
  settings: Settings;
  onToggle: () => void;
  onReturnToStart: () => void;
  onBack10: () => void;
  onBack50: () => void;
  onWpmChange: (wpm: number) => void;
  onOpenSettings: () => void;
}

export function Controls({
  isPlaying,
  hasText,
  settings,
  onToggle,
  onReturnToStart,
  onBack10,
  onBack50,
  onWpmChange,
  onOpenSettings,
}: ControlsProps) {
  const { wpm } = settings;
  const [rawWpm, setRawWpm] = useState(String(wpm));

  useEffect(() => { setRawWpm(String(wpm)); }, [wpm]);

  const handleWpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setRawWpm(raw);
    const v = parseInt(raw, 10);
    if (!isNaN(v) && v >= 60 && v <= 2000) onWpmChange(v);
  };

  const handleWpmBlur = () => {
    const v = parseInt(rawWpm, 10);
    if (isNaN(v) || v < 60) setRawWpm(String(wpm));
  };

  return (
    <div className={styles.bar}>
      <div className={styles.left}>
        <div className={styles.presets}>
          {SPEED_PRESETS.map((p) => (
            <button
              key={p}
              className={`${styles.preset} ${wpm === p ? styles.presetActive : ""}`}
              onClick={() => onWpmChange(p)}
            >
              {p}
            </button>
          ))}
        </div>
        <div className={styles.wpmCustom}>
          <input
            type="text"
            inputMode="numeric"
            className={styles.wpmInput}
            value={rawWpm}
            onChange={handleWpmChange}
            onBlur={handleWpmBlur}
          />
          <span className={styles.wpmUnit}>wpm</span>
        </div>
      </div>

      <div className={styles.nav}>
        <IconButton label="Return to start" size="lg" onClick={onReturnToStart} disabled={!hasText}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <line x1="5" y1="5" x2="5" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M18 6L9 11l9 5V6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>
        </IconButton>

        <IconButton label="Back 50 words" size="lg" onClick={onBack50} disabled={!hasText}>
          <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
            <path d="M10 3L4 7.5l6 4.5M18 3l-6 4.5 6 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="11" y="23" fontSize="10" fill="currentColor" fontWeight="700" textAnchor="middle">50</text>
          </svg>
        </IconButton>

        <IconButton label="Back 10 words" size="lg" onClick={onBack10} disabled={!hasText}>
          <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
            <path d="M13 3L7 7.5l6 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="11" y="23" fontSize="10" fill="currentColor" fontWeight="700" textAnchor="middle">10</text>
          </svg>
        </IconButton>

        <button
          className={`${styles.playBtn} ${isPlaying ? styles.playing : ""}`}
          onClick={onToggle}
          disabled={!hasText}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="4" y="3" width="4" height="14" rx="1.5" />
              <rect x="12" y="3" width="4" height="14" rx="1.5" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6 3.5l12 6.5-12 6.5V3.5z" />
            </svg>
          )}
        </button>

        <div className={styles.settingsSep}>
          <IconButton label="Settings" onClick={onOpenSettings}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.6 3.6l1.4 1.4M13 13l1.4 1.4M3.6 14.4L5 13M13 5l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </IconButton>
        </div>
      </div>
    </div>
  );
}
