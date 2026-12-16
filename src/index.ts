import type { Core } from '@strapi/strapi';
import { moveCaseStudyNarrative } from './bootstrap/move-case-study-narrative';

/**
 * Content types the Next.js frontend reads anonymously.
 * The Public role gets `find` (+ `findOne` for collections) on each of them.
 */
const PUBLIC_COLLECTIONS = ['blog', 'case-study', 'service', 'category', 'tag', 'author'];
const PUBLIC_SINGLES = [
  'home-page',
  'services-page',
  'blog-page',
  'case-studies-page',
  'about-page',
  'contact-page',
  'global',
  'navigation',
];

async function grantPublicReadAccess(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  const actions = [
    ...PUBLIC_COLLECTIONS.flatMap((n) => [`api::${n}.${n}.find`, `api::${n}.${n}.findOne`]),
    ...PUBLIC_SINGLES.map((n) => `api::${n}.${n}.find`),
  ];

  const existing = await strapi.db
    .query('plugin::users-permissions.permission')
    .findMany({ where: { role: publicRole.id, action: { $in: actions } } });
  const have = new Set(existing.map((p: { action: string }) => p.action));

  for (const action of actions) {
    if (have.has(action)) continue;
    await strapi.db
      .query('plugin::users-permissions.permission')
      .create({ data: { action, role: publicRole.id } });
    strapi.log.info(`[bootstrap] granted Public: ${action}`);
  }
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicReadAccess(strapi);
    await moveCaseStudyNarrative(strapi);
  },
};
