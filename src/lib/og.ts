import fs from 'node:fs/promises'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'

const WIDTH = 1200
const HEIGHT = 630

const fromRoot = (...parts: string[]) => path.join(process.cwd(), ...parts)
const font = (weight: 400 | 600) => fs.readFile(fromRoot('node_modules/@fontsource/lexend/files', `lexend-latin-${weight}-normal.woff2`))
const fonts = Promise.all([font(400), font(600)])

async function pngDataUri(file: string, size: number): Promise<string> {
  const png = await sharp(file).resize(size, size).png().toBuffer()
  return `data:image/png;base64,${png.toString('base64')}`
}

type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, children?: unknown, props = {}): Node => ({
  type,
  props: { style: type === 'div' ? { display: 'flex', ...style } : style, children, ...props },
})

export type OgImageOptions = {
  title: string
  subtitle: string
  /** Project ids whose icons are shown next to the text. */
  icons: string[]
}

/** The bundled font only covers Latin, so drop emoji and other symbols it can't draw. */
const drawable = (text: string) =>
  text
    .replace(/[^\u0020-\u024F\u2010-\u2026\u2122]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export async function renderOgImage({ title, subtitle, icons }: OgImageOptions): Promise<Uint8Array<ArrayBuffer>> {
  const [regular, semibold] = await fonts
  const iconSize = icons.length > 1 ? 140 : 260
  const iconUris = await Promise.all(icons.map((id) => pngDataUri(fromRoot('src/assets/projects', `${id}.webp`), iconSize)))
  const logo = await pngDataUri(fromRoot('public/favicon.svg'), 56)
  const cleanTitle = drawable(title)

  const svg = await satori(
    h(
      'div',
      {
        width: WIDTH,
        height: HEIGHT,
        boxSizing: 'border-box',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#fafafa',
        backgroundColor: '#09090b',
        backgroundImage: 'linear-gradient(160deg, #3b1d80 0%, #160d2b 38%, #09090b 70%)',
        fontFamily: 'Lexend',
      },
      [
        h('div', { alignItems: 'center', fontSize: 32, color: '#d4d4d8' }, [
          h('img', { marginRight: 20 }, undefined, { src: logo, width: 56, height: 56 }),
          'nemux.dev',
        ]),
        h('div', { alignItems: 'center', justifyContent: 'space-between' }, [
          h('div', { flexDirection: 'column', flex: 1, paddingRight: 48 }, [
            h('div', { fontSize: cleanTitle.length > 32 ? 56 : 72, fontWeight: 600, lineHeight: 1.15 }, cleanTitle),
            h('div', { marginTop: 24, fontSize: 30, lineHeight: 1.4, color: '#a1a1aa' }, drawable(subtitle)),
          ]),
          h(
            'div',
            // More than three icons do not fit in one column.
            icons.length > 3
              ? { flexWrap: 'wrap', flexShrink: 0, gap: 16, width: iconSize * 2 + 16 }
              : { flexDirection: 'column', flexShrink: 0, gap: 16 },
            iconUris.map((src) => h('img', { borderRadius: iconSize / 6 }, undefined, { src, width: iconSize, height: iconSize }))
          ),
        ]),
        h('div', {}),
      ]
    ) as Parameters<typeof satori>[0],
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: 'Lexend', data: regular, weight: 400, style: 'normal' },
        { name: 'Lexend', data: semibold, weight: 600, style: 'normal' },
      ],
    }
  )

  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer())
}
