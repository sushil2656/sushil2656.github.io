// Runs before the first paint, so the page never flashes in the wrong colours.
try { var t = localStorage.getItem('belegt.theme') } catch (e) {}
document.documentElement.dataset.theme = t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
