// Markdown extras for the notes.
// Callout boxes: `:::info[Title]` ... `:::` (also danger, success, note, tip,
// warning) become <aside class="callout callout-info"> with the title as
// <p class="callout-title">. Sätteri's directive syntax also reads "10:30" or "a:b" as
// inline directives; those go back to plain text.
import { defineMdastPlugin } from 'satteri';

const KINDS = new Set(['info', 'danger', 'success', 'note', 'tip', 'warning']);

const label = (node, ctx) => (node.children?.length ? `[${ctx.textContent(node)}]` : '');

export default defineMdastPlugin({
  name: 'callouts',
  containerDirective(node, ctx) {
    if (!KINDS.has(node.name)) return;
    ctx.setField(node, 'data', {
      hName: 'aside',
      hProperties: { className: ['callout', `callout-${node.name}`] },
    });
    const first = node.children[0];
    if (first?.data?.directiveLabel) {
      ctx.setField(first, 'data', {
        directiveLabel: true,
        hName: 'p',
        hProperties: { className: ['callout-title'] },
      });
    }
  },
  // ```js title="Solution 1": the title goes above the block as <p class="code-title">.
  code(node, ctx) {
    const title = node.meta?.match(/title="([^"]+)"/)?.[1];
    if (!title) return;
    ctx.insertBefore(node, {
      type: 'paragraph',
      data: { hProperties: { className: ['code-title'] } },
      children: [{ type: 'text', value: title }],
    });
  },
  textDirective(node, ctx) {
    ctx.replaceNode(node, { type: 'text', value: `:${node.name}${label(node, ctx)}` });
  },
  leafDirective(node, ctx) {
    ctx.replaceNode(node, {
      type: 'paragraph',
      children: [{ type: 'text', value: `::${node.name}${label(node, ctx)}` }],
    });
  },
});
