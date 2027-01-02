// Counts page visits and game starts with GoatCounter, without cookies. This runs on the
// public site only: the offline copy and the dev server never contact it. To leave a browser
// out of the numbers, open the site in it once with #toggle-goatcounter after the address.
const sites = ['magna-man.com', 'dantahir.github.io']

export function count(classic) {
  if (!sites.includes(location.hostname)) return
  // One fixed address per edition, so links with extra parameters count as the same page.
  window.goatcounter = {
    path: '/Magna-Man/' + (classic ? '?version=sculta' : ''),
    title: classic ? 'Magna-Man, Sculta Version' : 'Magna-Man',
  }
  const script = document.createElement('script')
  script.dataset.goatcounter = 'https://dantahir.goatcounter.com/count'
  script.src = 'https://gc.zgo.at/count.v5.js'
  // The browser refuses to run the file if it ever differs from this version.
  script.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ'
  script.crossOrigin = 'anonymous'
  const ready = new Promise((resolve) => (script.onload = resolve))
  document.head.append(script)
  // Only the first start after loading counts. Behind an ad blocker `ready` just keeps waiting.
  const started = { path: 'start-game', title: 'Started the game', event: true }
  document
    .getElementById('start')
    .addEventListener('click', () => ready.then(() => window.goatcounter.count(started)), { once: true })
}
