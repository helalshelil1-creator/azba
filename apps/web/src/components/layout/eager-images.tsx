'use client'

import { useEffect } from 'react'

/** Starts loading lazy images well before they scroll into view, so fast scrolling never shows empty image areas. */
export function EagerImages() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const img = e.target as HTMLImageElement
            img.loading = 'eager'
            io.unobserve(img)
          }
        })
      },
      { rootMargin: '2500px 0px' }
    )
    const scan = () => {
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => io.observe(img))
    }
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
  return null
}
