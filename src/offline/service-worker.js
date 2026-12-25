// The service worker: a small script that the browser runs next to the app.
// It keeps a copy of the app's files on the phone, so the app opens without internet.
// It never touches the items: those are in localStorage, which it can't even read.
//
// "npm run build" fills in the two values below (see vite.config.js).
const VERSION = '__VERSION__'
const FILES = __FILES__

// Other apps on drlnne.github.io share the same storage, so our copies have our name
const PREFIX = 'dear-things-'
const COPY = PREFIX + VERSION

// 1. A new version was published: download all of it. If one file fails, nothing changes
//    and the browser tries again later.
async function saveCopy() {
  const copy = await caches.open(COPY)
  await Promise.all(
    FILES.map(async (file) => {
      // ?v= and "reload" skip older copies kept along the way
      const response = await fetch(`${file}?v=${VERSION}`, { cache: 'reload' })
      if (!response.ok) throw new Error(`${file}: ${response.status}`)
      if (file === './') await checkPage(response.clone())
      await copy.put(file, response)
    }),
  )
  // Don't wait for the app to be closed. The open screen stays as it is: the new version
  // shows when you come back to the app (startOffline.js), or the next time it opens.
  await self.skipWaiting()
}

// Just after publishing, the server can still send the old page. It would ask for old files.
async function checkPage(response) {
  const page = await response.text()
  const scripts = FILES.filter((file) => file.endsWith('.js'))
  if (!scripts.some((file) => page.includes(file))) throw new Error('This page is an older one')
}

// 2. The new copy is complete: remove the older ones
async function removeOldCopies() {
  const names = await caches.keys()
  const old = names.filter((name) => name.startsWith(PREFIX) && name !== COPY)
  await Promise.all(old.map((name) => caches.delete(name)))
}

// 3. The app asks for a file: give the copy, or get it from the internet if there is none
async function answer(request) {
  const copy = await caches.open(COPY)
  const saved = await copy.match(request.mode === 'navigate' ? './' : request)
  return saved ?? fetch(request)
}

self.addEventListener('install', (event) => event.waitUntil(saveCopy()))
self.addEventListener('activate', (event) => event.waitUntil(removeOldCopies()))
self.addEventListener('fetch', (event) => {
  const isOurs = new URL(event.request.url).origin === self.location.origin
  if (event.request.method === 'GET' && isOurs) event.respondWith(answer(event.request))
})
