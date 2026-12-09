'use strict';

/**
 * One-time migration: case-study `challenge`, `solution` and `results` moved
 * from Strapi's Blocks editor to CKEditor (HTML). Rows written before the
 * switch still hold Blocks JSON as text; convert those to HTML.
 *
 * Idempotent: values that are not a Blocks JSON array (already HTML, empty,
 * null) are left untouched. Runs once (tracked in `strapi_migrations`), inside
 * a transaction, before Strapi syncs the schema.
 */

const TABLE = 'case_studies';
const FIELDS = ['challenge', 'solution', 'results'];

const escapeHtml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const renderText = (node) => {
  let out = escapeHtml(node.text).replace(/\n/g, '<br>');
  if (!out) return '';
  if (node.code) out = `<code>${out}</code>`;
  if (node.bold) out = `<strong>${out}</strong>`;
  if (node.italic) out = `<i>${out}</i>`;
  if (node.underline) out = `<u>${out}</u>`;
  if (node.strikethrough) out = `<s>${out}</s>`;
  return out;
};

const renderInline = (children = []) =>
  children
    .map((child) => {
      if (child.type === 'link') {
        return `<a href="${escapeHtml(child.url)}">${renderInline(child.children)}</a>`;
      }
      if (child.type === 'list-item') return `<li>${renderInline(child.children)}</li>`;
      if (child.type === 'list') return renderBlock(child);
      return renderText(child);
    })
    .join('');

function renderBlock(block) {
  switch (block.type) {
    case 'paragraph':
      return `<p>${renderInline(block.children)}</p>`;
    case 'heading': {
      const level = Math.min(Math.max(Number(block.level) || 2, 1), 6);
      return `<h${level}>${renderInline(block.children)}</h${level}>`;
    }
    case 'quote':
      return `<blockquote><p>${renderInline(block.children)}</p></blockquote>`;
    case 'code': {
      const text = (block.children || []).map((c) => c.text ?? '').join('');
      const lang = block.language ? ` class="language-${escapeHtml(block.language)}"` : '';
      return `<pre><code${lang}>${escapeHtml(text)}</code></pre>`;
    }
    case 'list': {
      const tag = block.format === 'ordered' ? 'ol' : 'ul';
      return `<${tag}>${renderInline(block.children)}</${tag}>`;
    }
    case 'image': {
      const img = block.image || {};
      if (!img.url) return '';
      const alt = escapeHtml(img.alternativeText || '');
      const size = img.width && img.height ? ` width="${img.width}" height="${img.height}"` : '';
      return `<figure class="image"><img src="${escapeHtml(img.url)}" alt="${alt}"${size}></figure>`;
    }
    default:
      return block.children ? `<p>${renderInline(block.children)}</p>` : '';
  }
}

/** Returns HTML for a Blocks value, or null if the value is not Blocks JSON. */
const blocksToHtml = (value) => {
  let blocks = value;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed.startsWith('[')) return null;
    try {
      blocks = JSON.parse(trimmed);
    } catch {
      return null;
    }
  }
  if (!Array.isArray(blocks) || !blocks.every((b) => b && typeof b.type === 'string')) return null;
  return blocks.map(renderBlock).join('');
};

module.exports = {
  blocksToHtml,

  async up(knex) {
    if (!(await knex.schema.hasTable(TABLE))) return;

    const present = [];
    for (const field of FIELDS) {
      if (await knex.schema.hasColumn(TABLE, field)) present.push(field);
    }
    if (present.length === 0) return;

    const rows = await knex(TABLE).select('id', ...present);
    for (const row of rows) {
      const update = {};
      for (const field of present) {
        const html = blocksToHtml(row[field]);
        if (html !== null) update[field] = html;
      }
      if (Object.keys(update).length > 0) {
        await knex(TABLE).where({ id: row.id }).update(update);
      }
    }
  },
};
