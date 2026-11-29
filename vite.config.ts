import { existsSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Which engineering screenshots exist (including subfolders); missing ones show a placeholder (restart dev after adding one).
const engineeringDir = 'public/media/engineering'
const engineeringImages = existsSync(engineeringDir) ? readdirSync(engineeringDir, { recursive: true }).map(String) : []

export default defineConfig({
  plugins: [react()],
  define: { __ENGINEERING_IMAGES__: JSON.stringify(engineeringImages) },
})
