export function withSectionAnchors(html: string): string {
  return html
    .replace(/<h2>(?=(\d+)\. )/g, '<h2 id="section-$1">')
    .replace(/<ol>([\s\S]*?)<\/ol>/, (_, items: string) => {
      let section = 0
      const links = items.replace(
        /<li>([\s\S]*?)<\/li>/g,
        (_item, label: string) =>
          `<li><a href="#section-${++section}">${label.trim()}</a></li>`
      )
      return `<ol class="doc-index">${links}</ol>`
    })
}
