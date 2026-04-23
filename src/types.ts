export interface SavedText {
  id: string;
  title: string;
  content: string;
  smartCleanup: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Settings {
  wpm: number;
  fontSize: number;
  showContext: boolean;
  pauseSentences: boolean;
}

export const SPEED_PRESETS = [100, 150, 200, 300, 400, 500, 600, 750, 900] as const;
export type SpeedPreset = typeof SPEED_PRESETS[number];

export const DEFAULT_SETTINGS: Settings = {
  wpm: 300,
  fontSize: 64,
  showContext: true,
  pauseSentences: true,
};
