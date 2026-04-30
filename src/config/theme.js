export const THEME = {
  "--color-bg": "#ffffff",
  "--color-text-primary": "#2b3947",
  "--color-text-muted": "#8a8a8a",
  "--color-accent": "#e8cf4d",
  "--color-tile-header": "#469cc6",
  "--color-tile-header-text": "#ffffff",
  "--color-error": "rgb(232, 87, 87)",
};

export function applyTheme(tokens = THEME) {
  Object.entries(tokens).forEach(([property, value]) => {
    document.documentElement.style.setProperty(property, value);
  });
}
