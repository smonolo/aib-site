const ELEMENT_ROLES: Record<string, string> = {
  table: 'table',
  thead: 'rowgroup',
  tbody: 'rowgroup',
  tr: 'row',
  th: 'columnheader',
  td: 'cell',
}

export function withTableRoles(html: string): string {
  return html
    .replace(
      /<td>(\s*<strong>[^<]*<\/strong>\s*)<\/td>/g,
      '<td role="rowheader">$1</td>'
    )
    .replace(
      /<(table|thead|tbody|tr|th|td)(?=[\s>])(?![^>]*\brole=)/g,
      (_, tag: string) => `<${tag} role="${ELEMENT_ROLES[tag]}"`
    )
}
