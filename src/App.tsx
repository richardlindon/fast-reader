import { useState, useMemo, useRef, useCallback } from 'react';
import { SavedText, Settings, DEFAULT_SETTINGS } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useReader } from './hooks/useReader';
import { applySmartCleanup } from './lib/smartCleanup';
import { DevProvider, useDevMode } from './context/DevContext';
import { DevLabel } from './components/DevLabel/DevLabel';
import { DevPanel } from './components/DevPanel/DevPanel';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Reader } from './components/Reader/Reader';
import { Controls } from './components/Controls/Controls';
import { Settings as SettingsPanel } from './components/Settings/Settings';
import { TextEditor } from './components/TextEditor/TextEditor';
import styles from './App.module.css';

type Modal = 'settings' | 'new' | { type: 'edit'; text: SavedText } | null;

function tokenize(content: string): string[] {
  return content.trim().split(/\s+/).filter(Boolean);
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function AppInner() {
  const [texts, setTexts] = useLocalStorage<SavedText[]>('fr-texts', []);
  const [settings, setSettings] = useLocalStorage<Settings>('fr-settings', DEFAULT_SETTINGS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [modal, setModal] = useState<Modal>(null);
  const { devMode, disable } = useDevMode();

  const activeText = texts.find(t => t.id === activeId) ?? null;
  const words = useMemo(() => {
    if (!activeText) return [];
    const content = activeText.smartCleanup
      ? applySmartCleanup(activeText.content)
      : activeText.content;
    return tokenize(content);
  }, [activeText]);

  const { currentIndex, isPlaying, play, pause, toggle, seek, goBack10, goBack50, reset, jumpTo } = useReader(words, settings.wpm, settings.pauseSentences);

  const wasPlayingRef = useRef(false);
  const handleSeekStart = useCallback(() => {
    wasPlayingRef.current = isPlaying;
    pause();
  }, [isPlaying, pause]);
  const handleSeekEnd = useCallback(() => {
    if (wasPlayingRef.current) play();
  }, [play]);

  const selectText = (text: SavedText) => {
    setActiveId(text.id);
    reset();
  };

  const saveText = (title: string, content: string, smartCleanup: boolean) => {
    if (modal === 'new') {
      const newText: SavedText = {
        id: generateId(),
        title,
        content,
        smartCleanup,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setTexts(prev => [newText, ...prev]);
      setActiveId(newText.id);
      reset();
    } else if (modal && typeof modal === 'object' && modal.type === 'edit') {
      setTexts(prev =>
        prev.map(t =>
          t.id === modal.text.id ? { ...t, title, content, smartCleanup, updatedAt: Date.now() } : t
        )
      );
      if (activeId === modal.text.id) {
        const readContent = smartCleanup ? applySmartCleanup(content) : content;
        jumpTo(0, tokenize(readContent).length);
      }
    }
    setModal(null);
  };

  const deleteText = (id: string) => {
    setTexts(prev => prev.filter(t => t.id !== id));
    if (activeId === id) {
      setActiveId(null);
      reset();
    }
  };

  return (
    <DevLabel name="App" style={{ display: 'flex', width: '100%', height: '100%' }}>
      <div className={styles.app}>
        <DevLabel name="Sidebar" style={{ display: 'flex', height: '100%' }}>
          <Sidebar
            texts={texts}
            activeId={activeId}
            onSelect={selectText}
            onEdit={text => setModal({ type: 'edit', text })}
            onDelete={deleteText}
            onNew={() => setModal('new')}
          />
        </DevLabel>

        <main className={styles.main}>
          <DevLabel name="Reader" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <Reader
              words={words}
              currentIndex={currentIndex}
              isPlaying={isPlaying}
              fontSize={settings.fontSize}
              showContext={settings.showContext}
              onSeek={seek}
              onSeekStart={handleSeekStart}
              onSeekEnd={handleSeekEnd}
            />
          </DevLabel>
          <DevLabel name="Controls">
            <Controls
              isPlaying={isPlaying}
              hasText={words.length > 0}
              settings={settings}
              onToggle={toggle}
              onReturnToStart={() => seek(0)}
              onBack10={goBack10}
              onBack50={goBack50}
              onWpmChange={wpm => setSettings(s => ({ ...s, wpm }))}
              onOpenSettings={() => setModal('settings')}
            />
          </DevLabel>
        </main>

        {modal === 'settings' && (
          <SettingsPanel
            settings={settings}
            onChange={setSettings}
            onClose={() => setModal(null)}
          />
        )}

        {(modal === 'new' || (modal && typeof modal === 'object' && modal.type === 'edit')) && (
          <TextEditor
            initial={modal && typeof modal === 'object' && modal.type === 'edit' ? modal.text : undefined}
            onSave={saveText}
            onClose={() => setModal(null)}
          />
        )}

        {devMode && <DevPanel onClose={disable} />}
      </div>
    </DevLabel>
  );
}

export default function App() {
  return (
    <DevProvider>
      <AppInner />
    </DevProvider>
  );
}
