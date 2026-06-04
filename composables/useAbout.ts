import * as prismic from '@prismicio/client'

const STATIC_ABOUT = {
  photo: '/images/muaaz.jpg',
  statement: [
    'I make work about the cost of becoming — what is gained, what is left behind, and what insists on remaining.',
    'My practice begins in language. In every work, text operates not as explanation but as primary material — painted, drawn, or written into the surface with the same urgency as any mark. Spanish and English coexist without hierarchy. The bilingual condition is not a style choice but a fact of the life the work comes from.',
    'The recurring subjects — wings and roots, fire and humility, financial ambition and spiritual obligation — are not metaphors. They are the actual tensions of building something new while remaining accountable to where you came from. The work is a private journal made public. The philosophical thinking made physical.',
  ],
  bio: [
    'Muhammad Muaaz is an artist born in Pakistan and raised in the vibrant landscapes of Peru. His practice spans painting, ceramics, drawing, and photography — work that begins in language and ends in physical form.',
    'Blurring the boundaries between art, commerce, education, and social dialogue, Muaaz thrives on cross-pollination. His projects explore how art can move people, challenge conventions, and spark conversations that matter.',
    'In his previous works, he has led the creative direction of a fashion research program that fostered social development by including communities from underdeveloped and rural areas. This initiative culminated in a capsule collection of baby alpaca garments — a dialogue between tradition, innovation, and identity. Parallel to this, he has developed a series of paintings that explore the relationship between nature and ordered chaos, reflecting his artistic investigation of balance and disruption.',
    'His passions orbit around curation, exhibition design, and cultural activism, especially within Latin America, a region where heritage is not just preserved but lived every day.',
    'Expanding his horizons, Muaaz is also learning Italian, his fourth language, with the aim of building professional connections in Italy and immersing himself in its rich traditions of heritage, preservation, and cultural development.',
  ],
}

export const useAbout = async () => {
  const config = useRuntimeConfig()
  const endpoint = config.public.prismicEndpoint

  if (!endpoint) return STATIC_ABOUT

  try {
    const client = prismic.createClient(endpoint)
    const doc = await client.getSingle('about_page')
    return {
      photo: (doc.data.photo as any)?.url || STATIC_ABOUT.photo,
      statement: STATIC_ABOUT.statement,
      bio: (prismic.asText(doc.data.bio as any) || '').split('\n\n').filter(Boolean)
    }
  } catch {
    return STATIC_ABOUT
  }
}
