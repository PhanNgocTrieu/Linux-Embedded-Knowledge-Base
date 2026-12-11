import { visit } from 'unist-util-visit';

/**
 * Converts ```mermaid fenced code blocks into <Mermaid chart="..." /> JSX
 * elements before Shiki runs, so diagrams are rendered client-side by Mermaid.js.
 */
export default function remarkMermaid() {
    return (tree) => {
        visit(tree, 'code', (node, index, parent) => {
            if (node.lang !== 'mermaid' || !parent || index == null) return;
            const title = /title="([^"]+)"/.exec(node.meta || '')?.[1];
            const attributes = [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }];
            if (title) attributes.push({ type: 'mdxJsxAttribute', name: 'title', value: title });
            parent.children[index] = {
                type: 'mdxJsxFlowElement',
                name: 'Mermaid',
                attributes,
                children: [],
            };
        });
    };
}
