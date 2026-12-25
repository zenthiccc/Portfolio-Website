export const accentLabels = {
  green: "Terminal green",
  gruvbox: "Gruvbox yellow",
  nord: "Nord frost",
  "tokyo-night": "Tokyo Night blue",
  catppuccin: "Catppuccin mauve",
  dracula: "Dracula pink",
} as const;

export type Accent = keyof typeof accentLabels;

export const accents = Object.keys(accentLabels) as Accent[];

export const defaultAccent: Accent = "green";

export const accentStorageKey = "accent";

export function isAccent(value: unknown): value is Accent {
  return accents.includes(value as Accent);
}
