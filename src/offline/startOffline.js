// True once a new version is saved on the phone, while the old one is still on screen
let hasNewVersion = false
// True on the screens where a refresh can't lose anything. App.jsx decides.
let canRefresh = false

export function allowRefresh(allowed) {
  canRefresh = allowed
}

// Starts the service worker, which keeps a copy of the app for offline use.
// If it can't start, the app still works, just not without internet.
export async function startOffline() {
  if (!('serviceWorker' in navigator)) return
  try {
    const worker = await navigator.serviceWorker.register('./service-worker.js', {
      updateViaCache: 'none',
    })
    // The new version's service worker has taken over from the old one
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      hasNewVersion = true
    })
    // A phone often keeps an app open in the background for days. Each time you come back,
    // show the new version if there is one, or else look for one.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return
      if (hasNewVersion && canRefresh) window.location.reload()
      else worker.update().catch(() => {})
    })
  } catch (error) {
    console.warn('No offline copy this time:', error)
  }
}
