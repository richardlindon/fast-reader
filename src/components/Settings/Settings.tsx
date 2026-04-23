import { useState, useEffect } from 'react';
import { Settings as SettingsType, SPEED_PRESETS } from '../../types';
import { useDevMode } from '../../context/DevContext';
import { DevLabel } from '../DevLabel/DevLabel';
import { Modal } from '../ui/Modal/Modal';
import { Button } from '../ui/Button/Button';
import styles from './Settings.module.css';

interface SettingsProps {
  settings: SettingsType;
  onChange: (s: SettingsType) => void;
  onClose: () => void;
}

const FONT_SIZES = [40, 48, 56, 64, 72, 80, 96];

export function Settings({ settings, onChange, onClose }: SettingsProps) {
  const set = (patch: Partial<SettingsType>) => onChange({ ...settings, ...patch });
  const { devMode, toggle: toggleDev } = useDevMode();
  const [rawWpm, setRawWpm] = useState(String(settings.wpm));

  useEffect(() => { setRawWpm(String(settings.wpm)); }, [settings.wpm]);

  return (
    <Modal title="Settings" onClose={onClose} width={460}>
      <div className={styles.section}>
        <label className={styles.label}>Reading speed</label>
        <div className={styles.presets}>
          {SPEED_PRESETS.map(p => (
            <button
              key={p}
              className={`${styles.chip} ${settings.wpm === p ? styles.chipActive : ''}`}
              onClick={() => set({ wpm: p })}
            >
              {p}
            </button>
          ))}
        </div>
        <div className={styles.customRow}>
          <label className={styles.subLabel}>Custom WPM</label>
          <input
            type="text"
            inputMode="numeric"
            className={styles.input}
            value={rawWpm}
            onChange={e => {
              const raw = e.target.value.replace(/[^0-9]/g, '');
              setRawWpm(raw);
              const v = parseInt(raw, 10);
              if (!isNaN(v) && v >= 60 && v <= 2000) set({ wpm: v });
            }}
            onBlur={() => {
              const v = parseInt(rawWpm, 10);
              if (isNaN(v) || v < 60) setRawWpm(String(settings.wpm));
            }}
          />
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.section}>
        <label className={styles.label}>Word size</label>
        <div className={styles.presets}>
          {FONT_SIZES.map(s => (
            <button
              key={s}
              className={`${styles.chip} ${settings.fontSize === s ? styles.chipActive : ''}`}
              onClick={() => set({ fontSize: s })}
            >
              {s}px
            </button>
          ))}
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.section}>
        <div className={styles.toggle}>
          <div>
            <div className={styles.label}>Show context words</div>
            <div className={styles.hint}>Display the previous and next word beside the current one</div>
          </div>
          <button
            className={`${styles.toggleBtn} ${settings.showContext ? styles.toggleOn : ''}`}
            onClick={() => set({ showContext: !settings.showContext })}
            aria-label="Toggle context words"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.section}>
        <div className={styles.toggle}>
          <div>
            <div className={styles.label}>Pause after sentences</div>
            <div className={styles.hint}>Lingers briefly on sentence-ending words so each thought lands</div>
          </div>
          <button
            className={`${styles.toggleBtn} ${settings.pauseSentences ? styles.toggleOn : ''}`}
            onClick={() => set({ pauseSentences: !settings.pauseSentences })}
            aria-label="Toggle sentence pauses"
          >
            <span className={styles.toggleThumb} />
          </button>
        </div>
      </div>

      <div className={styles.divider} />

      <DevLabel name="Settings · DevTools section">
        <div className={styles.section}>
          <div className={styles.toggle}>
            <div>
              <div className={styles.label}>Dev labels</div>
              <div className={styles.hint}>Outline every component with its name</div>
            </div>
            <button
              className={`${styles.toggleBtn} ${devMode ? styles.toggleOn : ''}`}
              onClick={toggleDev}
              aria-label="Toggle dev labels"
            >
              <span className={styles.toggleThumb} />
            </button>
          </div>
        </div>
      </DevLabel>

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );
}
