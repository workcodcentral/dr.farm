import { useEffect } from 'react'

const SITE = 'https://drfarmfabricators.co.ke'
const DEFAULT_IMG = `${SITE}/android-chrome-512x512.png`

/**
 * Inject per-page SEO tags into <head>.
 * @param {{ title: string, description: string, path: string, image?: string, schema?: object }} opts
 */
export function useSEO({ title, description, path, image = DEFAULT_IMG, schema }) {
  useEffect(() => {
    // Title
    document.title = title

    const set = (sel, attr, val) => {
      let el = document.querySelector(sel)
      if (!el) {
        el = document.createElement('meta')
        const [, attrName] = sel.match(/\[([^\]]+)=/) || []
        if (attrName) el.setAttribute(attrName.replace(/"/g, ''), sel.match(/="([^"]+)"/)?.[1] || '')
        document.head.appendChild(el)
      }
      el.setAttribute(attr, val)
    }

    const canonical = `${SITE}${path}`

    set('meta[name="description"]',        'content', description)
    set('meta[property="og:title"]',        'content', title)
    set('meta[property="og:description"]',  'content', description)
    set('meta[property="og:url"]',          'content', canonical)
    set('meta[property="og:image"]',        'content', image)
    set('meta[name="twitter:title"]',       'content', title)
    set('meta[name="twitter:description"]', 'content', description)
    set('meta[name="twitter:image"]',       'content', image)

    // Canonical
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = canonical

    // JSON-LD page schema
    if (schema) {
      const id = 'page-schema'
      let s = document.getElementById(id)
      if (!s) { s = document.createElement('script'); s.id = id; s.type = 'application/ld+json'; document.head.appendChild(s) }
      s.textContent = JSON.stringify(schema)
    }
  }, [title, description, path, image, schema])
}
