// Runs before the first paint, so the page never flashes in the wrong colours. Light unless the visitor chose dark.
try { var t = localStorage.getItem('vierwand.theme') } catch (e) {}
document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light'
