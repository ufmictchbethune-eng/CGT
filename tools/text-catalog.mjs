import { parse } from '@babel/parser';
import { createHash } from 'node:crypto';

const dataKeys = new Set(['title', 'label', 'description', 'details', 'subtitle', 'summary', 'question', 'answer', 'placeholder', 'buttonLabel', 'text', 'body', 'heading', 'shortLabel']);
const attributeKeys = new Set(['title', 'label', 'placeholder', 'alt', 'aria-label', 'description', 'sub', 'buttonLabel']);
export const isEditableFile = file => file === 'App.tsx' || file === 'constants.tsx' || /^components\/.+\.tsx$/.test(file);

// Même traitement des espaces que les enfants textuels JSX.
function jsxText(value) {
  const lines = value.split(/\r\n|\n|\r/);
  let last = 0;
  for (let i = 0; i < lines.length; i++) if (/[^ \t]/.test(lines[i])) last = i;
  let result = '';
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].replace(/\t/g, ' ');
    if (i !== 0) line = line.replace(/^ +/, '');
    if (i !== lines.length - 1) line = line.replace(/ +$/, '');
    if (line) result += line + (i !== last ? ' ' : '');
  }
  return result;
}

export function processTexts(source, file) {
  const ast = parse(source, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  const entries = new Map(), edits = new Map();
  function add(node, value, kind, wrap) {
    if (!/[\p{L}]/u.test(value) || (kind !== 'Image affichée' && /^https?:\/\//i.test(value))) return;
    const id = createHash('sha256').update(file + '\0' + kind + '\0' + value).digest('hex').slice(0, 20);
    entries.set(id, { id, group: file, kind, original: value });
    const call = '__cgtText(' + JSON.stringify(id) + ',' + JSON.stringify(value) + ')';
    edits.set(node.start + ':' + node.end, { start: node.start, end: node.end, text: wrap ? '{' + call + '}' : call });
  }
  function expression(node, kind) {
    if (!node) return;
    if (node.type === 'StringLiteral') add(node, node.value, kind, false);
    else if (node.type === 'ConditionalExpression') { expression(node.consequent, kind); expression(node.alternate, kind); }
  }
  function visit(node, parent) {
    if (!node || typeof node !== 'object' || !node.type) return;
    if (node.type === 'JSXText' && !['style', 'script'].includes(parent?.openingElement?.name?.name)) {
      add(node, jsxText(node.value), 'Texte affiché', true);
    } else if (node.type === 'JSXAttribute' && node.name.name === 'src' &&
      (parent?.name?.name === 'img' || parent?.name?.property?.name === 'img')) {
      if (node.value?.type === 'StringLiteral') add(node.value, node.value.value, 'Image affichée', true);
      else if (node.value?.type === 'JSXExpressionContainer') {
        const expr = node.value.expression;
        const config = source.slice(expr.start, expr.end).match(/\bstate\.config\.([a-zA-Z]\w*Url)\b/);
        if (config && config[1] !== 'logoUrl') {
          const caption = parent.attributes?.find(a => a.name?.name === 'alt')?.value?.value || config[1];
          const fallback = expr.type === 'LogicalExpression' && expr.right.type === 'StringLiteral' ? expr.right.value : '';
          const id = createHash('sha256').update(file + '\0image-config\0' + config[1]).digest('hex').slice(0,20);
          entries.set(id, { id, group:file, kind:'Image configurée', original:fallback, configKey:config[1], caption });
        } else expression(expr, 'Image affichée');
      }
    } else if (node.type === 'JSXAttribute' && attributeKeys.has(node.name.name)) {
      if (node.value?.type === 'StringLiteral') add(node.value, node.value.value, 'Champ ' + node.name.name, true);
      else if (node.value?.type === 'JSXExpressionContainer') expression(node.value.expression, 'Champ ' + node.name.name);
    } else if (node.type === 'JSXExpressionContainer' && parent?.type !== 'JSXAttribute') {
      expression(node.expression, 'Texte affiché');
    } else if (node.type === 'ObjectProperty' && node.value?.type === 'StringLiteral' && !node.computed) {
      const key = node.key.name || node.key.value;
      if (['image','imageUrl'].includes(key) && /^(https?:|\.\/|\/)/i.test(node.value.value)) add(node.value, node.value.value, 'Image affichée', false);
      else if (dataKeys.has(key)) add(node.value, node.value.value, 'Champ ' + key, false);
    }
    for (const [key, child] of Object.entries(node)) {
      if (['loc', 'extra', 'comments', 'leadingComments', 'trailingComments', 'innerComments', 'tokens'].includes(key)) continue;
      if (Array.isArray(child)) child.forEach(c => visit(c, node));
      else if (child && typeof child === 'object') visit(child, node);
    }
  }
  visit(ast.program, null);
  const ordered = [...edits.values()].sort((a, b) => b.start - a.start);
  let result = source;
  for (const edit of ordered) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
  if (ordered.length) result = 'import { textOverride as __cgtText } from "/src/textOverrides";\n' + result;
  return { code: result, entries: [...entries.values()] };
}
