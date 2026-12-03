'use client'

import { useEffect, useState } from 'react'

type PagePreview = {
  src: string
  width: number
  height: number
}

export function CvPreview() {
  const [pages, setPages] = useState<PagePreview[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const response = await fetch('/api/cv')
      if (!response.ok) {
        throw new Error('CV download failed')
      }

      const data = new Uint8Array(await response.arrayBuffer())
      const header = new TextDecoder().decode(data.slice(0, 5))
      if (header !== '%PDF-') {
        throw new Error('Downloaded file is not a PDF')
      }

      const pdfjs = await import('pdfjs-dist')
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

      const pdf = await pdfjs.getDocument({ data }).promise
      const rendered: PagePreview[] = []

      try {
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber)
          const viewport = page.getViewport({ scale: 2 })
          const canvas = document.createElement('canvas')
          const context = canvas.getContext('2d')
          if (!context) {
            throw new Error('Canvas unavailable')
          }

          canvas.width = viewport.width
          canvas.height = viewport.height
          await page.render({ canvasContext: context, viewport }).promise
          rendered.push({
            src: canvas.toDataURL('image/png'),
            width: viewport.width,
            height: viewport.height,
          })
        }
      } finally {
        await pdf.destroy()
      }

      if (!cancelled) {
        setPages(rendered)
      }
    }

    load().catch(() => {
      if (!cancelled) setError(true)
    })

    return () => {
      cancelled = true
    }
  }, [])

  if (error) {
    return (
      <p className="px-6 py-16 text-center text-sm text-zinc-600 dark:text-zinc-400">
        The CV could not be loaded. Use Download CV to open it directly.
      </p>
    )
  }

  if (pages.length === 0) {
    return (
      <p className="px-6 py-16 text-center text-sm text-zinc-500 dark:text-zinc-400">
        Loading CV…
      </p>
    )
  }

  return (
    <div
      className="max-h-[80vh] space-y-4 overflow-y-auto bg-zinc-100 p-4 sm:p-6 dark:bg-zinc-900"
      aria-label="Preview of Faseeh Ahmad’s CV"
    >
      {pages.map((page, index) => (
        <img
          key={page.src}
          src={page.src}
          width={page.width}
          height={page.height}
          alt={`CV page ${index + 1}`}
          className="w-full bg-white"
        />
      ))}
    </div>
  )
}
