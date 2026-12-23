import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Look for files next to index.html, because GitHub Pages puts the app in /dear-things/
  base: './',
  plugins: [react()],
})
