import { useEffect } from 'react';
import { DevLabel } from '../../DevLabel/DevLabel';
import styles from './Modal.module.css';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
}

export function Modal({ title, onClose, children, width = 520 }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <DevLabel name="Modal">
        <div
          className={styles.panel}
          style={{ width }}
          onMouseDown={e => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
          </div>
          <div className={styles.body}>{children}</div>
        </div>
      </DevLabel>
    </div>
  );
}
