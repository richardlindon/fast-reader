export type CleanupRule = {
  id: string;
  label: string;
  apply: (text: string) => string;
};

export const CLEANUP_RULES: CleanupRule[] = [
  {
    id: 'brackets',
    label: 'Remove bracket citations [1], [edit], [citation needed]…',
    apply: (text) =>
      text
        .replace(/\[[^\]]*\]/g, '')
        .replace(/[ \t]{2,}/g, ' ')
        .trim(),
  },
];

export function applySmartCleanup(text: string): string {
  return CLEANUP_RULES.reduce((t, rule) => rule.apply(t), text);
}

export function countCleanupMatches(text: string): number {
  return CLEANUP_RULES.reduce((n, rule) => {
    if (rule.id === 'brackets') {
      return n + (text.match(/\[[^\]]*\]/g)?.length ?? 0);
    }
    return n;
  }, 0);
}
