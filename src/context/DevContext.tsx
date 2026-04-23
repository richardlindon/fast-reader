import { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface DevContextValue {
  devMode: boolean;
  toggle: () => void;
  disable: () => void;
}

const DevContext = createContext<DevContextValue>({ devMode: false, toggle: () => {}, disable: () => {} });

export function useDevMode() {
  return useContext(DevContext);
}

export function DevProvider({ children }: { children: React.ReactNode }) {
  const [devMode, setDevMode] = useState(false);
  const toggle = useCallback(() => setDevMode(v => !v), []);
  const disable = useCallback(() => setDevMode(false), []);

  useEffect(() => {
    (window as unknown as Record<string, unknown>).__devLabels = toggle;
    return () => {
      delete (window as unknown as Record<string, unknown>).__devLabels;
    };
  }, [toggle]);

  return (
    <DevContext.Provider value={{ devMode, toggle, disable }}>
      {children}
    </DevContext.Provider>
  );
}
