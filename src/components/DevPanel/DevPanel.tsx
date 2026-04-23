import styles from './DevPanel.module.css';

interface DevPanelProps {
  onClose: () => void;
}

export function DevPanel({ onClose }: DevPanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.icon}>⬡</span>
        <span className={styles.title}>Dev Labels</span>
        <button className={styles.close} onClick={onClose} aria-label="Hide labels">✕</button>
      </div>
      <p className={styles.hint}>Component outlines are active.</p>
      <p className={styles.hint}>Run <code className={styles.code}>__devLabels()</code> in console to toggle.</p>
    </div>
  );
}
