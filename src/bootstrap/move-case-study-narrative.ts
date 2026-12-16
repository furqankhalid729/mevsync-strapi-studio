import type { Core } from '@strapi/strapi';

/**
 * One-time move of the fixed case-study narrative fields (challenge, solution,
 * results) into the `body` dynamic zone as `blocks.text` sections, so editors
 * can reorder them and mix them with other sections.
 *
 * - Runs once per database (flag in the core store), at bootstrap, when the
 *   component tables already exist.
 * - Only touches documents whose draft `body` is empty and that have narrative
 *   content. The old fields are left in place.
 * - Published documents are re-published only when the draft has no unpublished
 *   edits (draft not updated after it was last published); otherwise only the
 *   draft gets the new body and the editor publishes when ready.
 */

const UID = 'api::case-study.case-study';
const FIELDS = ['challenge', 'solution', 'results'] as const;
const FLAG = { type: 'core', name: 'mevsync', key: 'case-study-narrative-moved-to-body' } as const;

const hasText = (html: unknown) =>
  typeof html === 'string' && html.replace(/<[^>]*>/g, '').trim().length > 0;

export async function moveCaseStudyNarrative(strapi: Core.Strapi, { force = false } = {}) {
  if (!force && (await strapi.store.get(FLAG))) return { skipped: true, moved: 0, republished: 0 };

  const docs = strapi.documents(UID);
  const drafts = await docs.findMany({
    status: 'draft',
    fields: ['title', ...FIELDS, 'updatedAt'],
    populate: { body: true },
    limit: 10000,
  } as any);

  let moved = 0;
  let republished = 0;

  for (const draft of drafts as any[]) {
    if (Array.isArray(draft.body) && draft.body.length > 0) continue;

    const sections = FIELDS.filter((f) => hasText(draft[f])).map((f) => ({
      __component: 'blocks.text',
      body: draft[f],
    }));
    if (sections.length === 0) continue;

    const published: any = await docs.findOne({
      documentId: draft.documentId,
      status: 'published',
      fields: ['publishedAt'],
    } as any);
    // Allow a little slack: publishing writes both rows within the same request.
    const draftInSync =
      published && new Date(draft.updatedAt).getTime() <= new Date(published.publishedAt).getTime() + 1000;

    await docs.update({ documentId: draft.documentId, data: { body: sections } } as any);
    moved++;

    if (published && draftInSync) {
      await docs.publish({ documentId: draft.documentId });
      republished++;
    } else if (published) {
      strapi.log.warn(
        `[case-study body] "${draft.title}" has unpublished edits; body added to the draft only. Publish it when ready.`,
      );
    }
  }

  await strapi.store.set({ ...FLAG, value: { at: new Date().toISOString(), moved, republished } });
  strapi.log.info(`[case-study body] moved narrative into body for ${moved} case studies (${republished} re-published)`);
  return { skipped: false, moved, republished };
}
