import { existsSync, readdirSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Which engineering screenshots exist (including subfolders); missing ones show a placeholder (restart dev after adding one).
const engineeringDir = 'public/media/engineering'
const engineeringImages = existsSync(engineeringDir) ? readdirSync(engineeringDir, { recursive: true }).map(String) : []

// Link previews and crawlers read the HTML without running the app, so German gets its own /de/ page.
// Each pair is [text in index.html, German text]; the build fails if index.html no longer contains one.
const german: [string, string][] = [
  ['<html lang="en">', '<html lang="de">'],
  ['Mossab Idbenkellal is a Digital Product Builder in Oujda, Morocco, connecting technology, user experience, and marketing to build useful digital products.', 'Mossab Idbenkellal ist Digital Product Builder in Oujda, Marokko, und verbindet Technologie, User Experience und Marketing zu nützlichen digitalen Produkten.'],
  ['Good questions. Better products. Explore Mossab’s independent digital products and creative work.', 'Gute Fragen. Bessere Produkte. Entdecken Sie Mossabs eigene digitale Produkte und kreative Arbeiten.'],
  ['Good questions. Better products. Mossab Idbenkellal, Digital Product Builder', 'Gute Fragen. Bessere Produkte. Mossab Idbenkellal, Digital Product Builder'],
  ['property="og:url" content="https://mossab.online/"', 'property="og:url" content="https://mossab.online/de/"'],
  ['rel="canonical" href="https://mossab.online/"', 'rel="canonical" href="https://mossab.online/de/"'],
  ['/media/share.jpg', '/media/share-de.jpg'],
  ['I connect technology and marketing and build digital products from idea to launch. This page needs JavaScript to show the projects.', 'Ich verbinde Technologie und Marketing und entwickle digitale Produkte von der Idee bis zum Launch. Für die Projekte benötigt diese Seite JavaScript.'],
]
const germanPage: Plugin = {
  name: 'german-page',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html']
    if (page?.type !== 'asset') return this.error('index.html is missing from the build')
    let html = String(page.source)
    for (const [en, de] of german) {
      if (!html.includes(en)) this.error(`index.html changed; update the German page text for: ${en}`)
      html = html.replace(en, de)
    }
    this.emitFile({ type: 'asset', fileName: 'de/index.html', source: html })
  },
}

export default defineConfig({
  plugins: [react(), germanPage],
  define: { __ENGINEERING_IMAGES__: JSON.stringify(engineeringImages) },
})
