// Applies the saved theme before the first paint to avoid a flash of the wrong palette.
// Kept as a file (not inline) so the site can ship a strict script-src CSP.
try {
  document.documentElement.dataset.theme =
    localStorage.getItem('portfolio.theme') === 'light' ? 'light' : 'dark'
} catch (error) {
  document.documentElement.dataset.theme = 'dark'
}
