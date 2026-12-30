import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'
import { format } from 'prettier'

const contentDir = join(
  dirname(fileURLToPath(import.meta.url)),
  '../content/camera'
)

function renderChange(item) {
  const change = item.text.match(/^\*\*(.+?)\.\*\* (.+)$/)
  if (!change) {
    throw new Error(`Expected "**Label.** Sentence.", got: ${item.text}`)
  }
  const [, label, description] = change
  return `<li><h3>${marked.parseInline(label)}</h3><p>${marked.parseInline(description)}</p></li>`
}

function renderRelease(source) {
  const [heading, list] = marked
    .lexer(source)
    .filter(token => token.type !== 'space')
  const release = heading.text.match(/^(\S+) \((.+)\)$/)
  if (!release || list?.type !== 'list') {
    throw new Error(
      `Expected "## version (date)" and a list, got: ${heading.text}`
    )
  }
  const [, version, date] = release
  return `<section><header><h2>${version}</h2><p>${date}</p></header><ul>${list.items.map(renderChange).join('')}</ul></section>`
}

for (const name of ['changelog', 'changelog.en']) {
  const markdown = await readFile(join(contentDir, `${name}.md`), 'utf8')
  const releases = markdown.split(/^(?=## )/m).slice(1)
  const outBody = join(contentDir, 'bodies', `${name}.body.html`)
  const body = await format(releases.map(renderRelease).join('\n'), {
    parser: 'html',
  })
  await writeFile(outBody, body, 'utf8')
  console.log(`Wrote ${outBody}`)
}
