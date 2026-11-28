import { replaceSource } from 'fumadocs-core/mdx-plugins/stringifier'

type File = Parameters<typeof replaceSource>[0]
type Nodes = Parameters<typeof replaceSource>[1]
type Root = Extract<Nodes, { type: 'root' }>
type Blockquote = Extract<Nodes, { type: 'blockquote' }>
type Paragraph = Extract<Nodes, { type: 'paragraph' }>
type Text = Extract<Nodes, { type: 'text' }>

const ALERT_PATTERN = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\r?\n)?/i

const ALERT_MAP: Record<string, { type: 'info' | 'idea' | 'warning' | 'error'; title: string }> = {
  NOTE: { type: 'info', title: 'Note' },
  TIP: { type: 'idea', title: 'Tip' },
  IMPORTANT: { type: 'info', title: 'Important' },
  WARNING: { type: 'warning', title: 'Warning' },
  CAUTION: { type: 'error', title: 'Caution' },
}

/**
 * Converts GitHub-style alert blockquotes (`> [!TIP]`, `> [!IMPORTANT]`, etc.) into
 * Fumadocs `<Callout>` MDX JSX nodes, while updating source replacements so `.md` exports
 * remain clean.
 */
export function remarkGithubAlerts(): (tree: Root, file: File) => void {
  return (tree, file) => {
    const visit = (nodes: Nodes[]) => {
      for (const node of nodes) {
        if (node.type === 'blockquote') {
          transformAlert(node, file)
        }
        if ('children' in node && Array.isArray(node.children)) {
          visit(node.children as Nodes[])
        }
      }
    }
    visit(tree.children)
  }
}

function transformAlert(node: Blockquote, file: File) {
  const firstChild = node.children[0]
  if (!firstChild || firstChild.type !== 'paragraph') return

  const paragraph = firstChild as Paragraph
  const firstInline = paragraph.children[0]
  if (!firstInline || firstInline.type !== 'text') return

  const textNode = firstInline as Text
  const match = ALERT_PATTERN.exec(textNode.value)
  if (!match) return

  const kind = match[1].toUpperCase()
  const config = ALERT_MAP[kind]
  if (!config) return

  const remainder = textNode.value.slice(match[0].length)
  if (remainder.length > 0) {
    textNode.value = remainder
    replaceSource(file, textNode, remainder)
  } else {
    replaceSource(file, textNode, '')
    paragraph.children.shift()
    if (paragraph.children[0]?.type === 'break') {
      replaceSource(file, paragraph.children[0], '')
      paragraph.children.shift()
    }
    if (paragraph.children.length === 0) {
      node.children.shift()
    }
  }

  Object.assign(node, {
    type: 'mdxJsxFlowElement',
    name: 'Callout',
    attributes: [
      { type: 'mdxJsxAttribute', name: 'type', value: config.type },
      { type: 'mdxJsxAttribute', name: 'title', value: config.title },
    ],
  })
}
