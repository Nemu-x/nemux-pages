/** Helpers that turn GitHub release notes into post titles and descriptions. */

const MAX_DESCRIPTION = 160

/** Remove markdown syntax and leading emoji/bullets from a piece of text. */
function toPlainText(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|`)/g, '')
    .replace(/(^|\s)[*_](\S[^*_]*)[*_](?=\W|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .replace(/^[^\p{L}\p{N}"“(]+/u, '')
    .trim()
}

function shorten(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text
  const head = text.slice(0, MAX_DESCRIPTION)
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '))
  if (sentenceEnd >= 60) return head.slice(0, sentenceEnd + 1)
  return `${head.slice(0, head.lastIndexOf(' ')).replace(/[\s,;:.—-]+$/, '')}…`
}

/**
 * First meaningful sentence(s) of the release notes. Headings, images, tables and
 * quoted notices ("you will be asked to reinstall…") don't describe the release.
 */
export function extractDescription(body: string, fallback: string): string {
  const listItem = /^\s*([-*+]|\d+\.)\s+/
  for (const block of body.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const lines = block.split('\n').filter((line) => line.trim() && !/^\s*(#|!\[|\||>|<|```|---)/.test(line))
    if (!lines.length) continue

    // Join hard-wrapped lines, stopping where the next list item starts.
    const nextItem = lines.findIndex((line, i) => i > 0 && listItem.test(line))
    let text = toPlainText(lines.slice(0, nextItem === -1 ? undefined : nextItem).join(' '))

    if (/^(what's changed|full changelog)/i.test(text)) continue
    // "Intro sentence. New options:" — the part leading into a list is useless on its own.
    text = text.replace(/([.!?])\s+[^.!?]*:$/, '$1')
    if (text.length < 10) continue
    return shorten(text)
  }
  return fallback
}

/** Release name, prefixed with the project name when the release is only called "v1.2.3". */
export function releaseTitle(releaseName: string | null, tagName: string, projectName: string): string {
  const name = (releaseName ?? '').trim()
  return !name || /^v?\d[\w.-]*$/i.test(name) ? `${projectName} ${tagName}` : name
}
