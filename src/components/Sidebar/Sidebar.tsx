import { useState } from 'react';
import { SavedText } from '../../types';
import { IconButton } from '../ui/IconButton/IconButton';
import { InfoModal } from '../InfoModal/InfoModal';
import styles from './Sidebar.module.css';

interface SidebarProps {
  texts: SavedText[];
  activeId: string | null;
  onSelect: (text: SavedText) => void;
  onEdit: (text: SavedText) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
}

function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function preview(content: string) {
  return content.replace(/\s+/g, ' ').slice(0, 80);
}

export function Sidebar({ texts, activeId, onSelect, onEdit, onDelete, onNew }: SidebarProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.logo}>FastReader</span>
        <IconButton label="New text" variant="accent" onClick={onNew}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </IconButton>
      </div>

      <button className={styles.infoBtn} onClick={() => setShowInfo(true)}>
        What is this?
      </button>

      <div className={styles.listLabel}>Library</div>

      <ul className={styles.list}>
        {texts.length === 0 && (
          <li className={styles.empty}>No texts yet. Click + to add one.</li>
        )}
        {texts.map(text => (
          <li
            key={text.id}
            className={`${styles.item} ${activeId === text.id ? styles.active : ''}`}
            onClick={() => onSelect(text)}
            onMouseEnter={() => setHoveredId(text.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className={styles.itemMain}>
              <div className={styles.itemTitle}>{text.title}</div>
              <div className={styles.itemPreview}>{preview(text.content)}</div>
              <div className={styles.itemDate}>{formatDate(text.updatedAt)}</div>
            </div>
            <div className={`${styles.itemActions} ${hoveredId === text.id || activeId === text.id ? styles.visible : ''}`}>
              <IconButton
                label="Edit text"
                size="sm"
                onClick={e => { e.stopPropagation(); onEdit(text); }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M9 1.5l2.5 2.5L4 11.5H1.5V9L9 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
                </svg>
              </IconButton>
              <IconButton
                label="Delete text"
                size="sm"
                variant="danger"
                onClick={e => { e.stopPropagation(); onDelete(text.id); }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 3.5h9M5 3.5V2h3v1.5M5.5 6v4M7.5 6v4M3 3.5l.7 7h5.6l.7-7H3z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </IconButton>
            </div>
          </li>
        ))}
      </ul>
    </aside>

    {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}
    </>
  );
}
