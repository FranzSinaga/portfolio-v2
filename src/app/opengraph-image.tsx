import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// Link preview image for every page (blog posts point to it explicitly), in the site's dark palette with the coral accent
export const alt = 'Franz Sinaga, Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Prerendered at build time, so the font file is read once from the repo
export default async function OpengraphImage() {
  const bricolage = await readFile(join(process.cwd(), 'src/app/fonts/bricolage-grotesque-800.woff'))
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 80,
        background: '#161618',
        color: '#EDEDED',
        fontFamily: 'Bricolage'
      }}
    >
      <div style={{ display: 'flex', fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
        <span style={{ color: '#EE7B5F' }}>_</span>franz
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>Franz Sinaga</div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 32, fontSize: 40, letterSpacing: -0.5, color: '#9B9BA1' }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: '#EE7B5F', marginRight: 20 }} />
          Software Engineer in Indonesia
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Bricolage', data: bricolage, weight: 800, style: 'normal' }] }
  )
}
