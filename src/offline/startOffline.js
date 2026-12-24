// Starts the service worker, which keeps a copy of the app for offline use.
// If it can't start, the app still works, just not without internet.
export async function startOffline() {
  if (!('serviceWorker' in navigator)) return
  try {
    const worker = await navigator.serviceWorker.register('./service-worker.js', {
      updateViaCache: 'none',
    })
    // A phone often keeps an app open in the background for days,
    // so also look for a new version each time you come back to it
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) worker.update().catch(() => {})
    })
  } catch (error) {
    console.warn('No offline copy this time:', error)
  }
}
