import { useState } from 'react';
import { SavedText } from '../../types';
import { countCleanupMatches } from '../../lib/smartCleanup';
import { DevLabel } from '../DevLabel/DevLabel';
import { Modal } from '../ui/Modal/Modal';
import { Button } from '../ui/Button/Button';
import styles from './TextEditor.module.css';

interface TextEditorProps {
  initial?: SavedText;
  onSave: (title: string, content: string, smartCleanup: boolean) => void;
  onClose: () => void;
}

function autoTitle(content: string) {
  const first = content.trim().slice(0, 60).replace(/\s+/g, ' ');
  return first.length < content.trim().length ? first + '…' : first;
}

export function TextEditor({ initial, onSave, onClose }: TextEditorProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [smartCleanup, setSmartCleanup] = useState(initial?.smartCleanup ?? true);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const matchCount = smartCleanup ? countCleanupMatches(content) : 0;

  const handleSave = () => {
    const trimmedContent = content.trim();
    if (!trimmedContent) return;
    const finalTitle = title.trim() || autoTitle(trimmedContent);
    onSave(finalTitle, trimmedContent, smartCleanup);
  };

  return (
    <Modal
      title={initial ? 'Edit text' : 'Add new text'}
      onClose={onClose}
      width={600}
    >
      <DevLabel name="TextEditor">
        <div className={styles.field}>
          <label className={styles.label}>Title</label>
          <input
            className={styles.input}
            type="text"
            placeholder="Auto-generated from content if left blank"
            value={title}
            onChange={e => setTitle(e.target.value)}
            autoFocus
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Content</label>
          <textarea
            className={styles.textarea}
            placeholder="Paste or type your text here…"
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={14}
          />
          <div className={styles.wordCount}>
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </div>
        </div>

        <div className={styles.cleanupRow}>
          <input
            id="smart-cleanup"
            type="checkbox"
            className={styles.checkbox}
            checked={smartCleanup}
            onChange={e => setSmartCleanup(e.target.checked)}
          />
          <div className={styles.cleanupText}>
            <label htmlFor="smart-cleanup" className={styles.cleanupLabel}>
              Smart cleanup
            </label>
            <span className={styles.cleanupHint}>
              Hides bracket citations like [1], [edit], [citation needed] while reading
              {matchCount > 0 && (
                <span className={styles.cleanupBadge}>
                  {matchCount} {matchCount === 1 ? 'match' : 'matches'} found
                </span>
              )}
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!content.trim()}>
            {initial ? 'Save changes' : 'Add text'}
          </Button>
        </div>
      </DevLabel>
    </Modal>
  );
}
