import { cvDownloadUrl } from '@/lib/cv'

export const dynamic = 'force-dynamic'

export async function GET() {
  const response = await fetch(cvDownloadUrl, { cache: 'no-store' })

  if (!response.ok || !response.body) {
    return new Response('Unable to download CV', { status: 502 })
  }

  return new Response(response.body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Cache-Control': 'no-store',
    },
  })
}
