/**
 * Moves `data-label="…"` from a code fence's meta string onto the code block
 * as an attribute, so CodeGroup can use it as the tab label:
 *
 *   ```bash data-label="npm"
 *
 * Must run before rehype-pretty-code. Otherwise rehype-pretty-code treats the
 * quoted label as a word to highlight and never exposes it as an attribute.
 */

type Node = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  data?: { meta?: string | null };
  children?: Node[];
};

const LABEL_PATTERN = /\s*data-label=(?:"([^"]*)"|'([^']*)')/;

function visit(node: Node, parent?: Node) {
  if (
    node.type === "element" &&
    node.tagName === "code" &&
    parent?.type === "element" &&
    parent.tagName === "pre" &&
    node.data?.meta
  ) {
    const match = node.data.meta.match(LABEL_PATTERN);
    if (match) {
      // Set on <pre>: rehype-pretty-code turns that element into the wrapping
      // <figure> and keeps its properties, but rebuilds <pre>/<code>.
      parent.properties = {
        ...parent.properties,
        "data-label": match[1] ?? match[2],
      };
      node.data.meta = node.data.meta.replace(LABEL_PATTERN, "").trim();
    }
  }
  node.children?.forEach((child) => visit(child, node));
}

export function rehypeCodeLabel() {
  return (tree: Node) => visit(tree);
}
