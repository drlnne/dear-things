import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// After each build, writes the service worker with the list of all built files,
// and a version made from what is in them. If any file changes, the version changes too,
// and that is how phones notice an update.
function offlineCopy() {
  let folder
  return {
    name: 'offline-copy',
    apply: 'build',
    configResolved(config) {
      folder = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const source = readFileSync('src/offline/service-worker.js', 'utf8')
      const files = readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .sort()

      const hash = createHash('sha256').update(source)
      for (const file of files) hash.update(readFileSync(file))

      // "./" is the page itself, index.html
      const urls = files
        .map((file) => './' + file.slice(folder.length + 1).replaceAll('\\', '/'))
        .map((url) => (url === './index.html' ? './' : url))

      const worker = source
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(urls, null, 2))
      writeFileSync(join(folder, 'service-worker.js'), worker)
    },
  }
}

export default defineConfig({
  // Look for files next to index.html, because GitHub Pages puts the app in /dear-things/
  base: './',
  plugins: [react(), offlineCopy()],
})
