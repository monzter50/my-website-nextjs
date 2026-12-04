import type { Code, Parent, Root, RootContent } from "mdast";

/** The bit of mdast-util-mdx-jsx this plugin emits; the package's types aren't a direct dependency. */
interface MdxJsxFlowElement {
  type: "mdxJsxFlowElement"
  name: string
  attributes: { type: "mdxJsxAttribute"; name: string; value: string }[]
  children: []
}

const TITLE = /title=(?:"([^"]*)"|'([^']*)')/;

function toMermaid(node: Code): MdxJsxFlowElement {
  const match = node.meta?.match(TITLE);
  const title = match?.[1] ?? match?.[2];
  const attributes: MdxJsxFlowElement["attributes"] = [ { type: "mdxJsxAttribute",
    name: "chart",
    value: node.value } ];
  if (title) {
    attributes.push({ type: "mdxJsxAttribute",
      name: "title",
      value: title });
  }
  return { type: "mdxJsxFlowElement",
    name: "Mermaid",
    attributes,
    children: [] };
}

function walk(parent: Parent) {
  parent.children = parent.children.map((child) => {
    if (child.type === "code" && child.lang === "mermaid") {
      return toMermaid(child) as unknown as RootContent;
    }
    if ("children" in child) {
      walk(child);
    }
    return child;
  });
}

/**
 * Turns ```mermaid fences into <Mermaid chart="…" title="…" /> before
 * rehype-pretty-code sees them, so they render as diagrams instead of code.
 * Optional caption: ```mermaid title="Flujo de captura"
 */
export default function remarkMermaid() {
  return (tree: Root) => walk(tree);
}
