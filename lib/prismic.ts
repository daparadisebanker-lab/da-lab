/**
 * Prismic client setup.
 *
 * To connect your Prismic repository:
 * 1. Create a repo at https://prismic.io
 * 2. Add NUXT_PUBLIC_PRISMIC_ENDPOINT=https://your-repo.cdn.prismic.io/api/v2 to .env
 * 3. Create a single-type document "about_page" with fields:
 *    - bio        (Rich Text)
 *    - photo      (Image)
 *
 * Without the env var the site falls back to static content in composables/useAbout.ts.
 */

import * as prismic from '@prismicio/client'

export const createPrismicClient = (endpoint: string) =>
  prismic.createClient(endpoint, { fetchOptions: { next: { revalidate: 60 } } })
