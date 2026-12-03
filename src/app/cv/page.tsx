import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export const metadata: Metadata = {
  title: 'CV',
  description: 'Preview of Faseeh Ahmad’s curriculum vitae.',
}

export default function CvPage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Curriculum Vitae
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            Read my CV here, or download a copy to keep.
          </p>
        </div>
        <Button
          href="/faseeh-ahmad-cv.pdf"
          download="Faseeh-Ahmad-CV.pdf"
          variant="secondary"
          className="w-full shrink-0 sm:w-auto"
        >
          Download CV
        </Button>
      </header>
      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-100 bg-white dark:border-zinc-700/40">
        <iframe
          src="/faseeh-ahmad-cv.pdf"
          title="Preview of Faseeh Ahmad’s CV"
          className="h-[80vh] min-h-[36rem] w-full"
        />
      </div>
    </Container>
  )
}
