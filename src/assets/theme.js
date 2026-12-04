try {
  const theme = localStorage.getItem('research-atlas-theme');
  if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
} catch {
  // The page uses its default theme when storage is unavailable.
}
