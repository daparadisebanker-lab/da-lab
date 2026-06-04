import * as prismic from '@prismicio/client'

const STATIC_ABOUT = {
  photo: '/images/muaaz.jpg',
  bio: [
    'Muhammad Muaaz is a multidisciplinary designer and unapologetic art geek, born in Pakistan and raised in the vibrant landscapes of Peru. His journey began at his family\'s private school and later took shape through an A Level in Art & Design with Cambridge International Education, where he discovered that creativity could be both discipline and rebellion.',
    'Blurring the boundaries between art, commerce, education, and social dialogue, Muaaz thrives on cross-pollination. His projects explore how design can move people, challenge conventions, and spark conversations that matter.',
    'In his previous works, he has led the creative direction of a fashion research program that fostered social development by including communities from underdeveloped and rural areas. This initiative culminated in a capsule collection of baby alpaca garments—a dialogue between tradition, innovation, and identity. Parallel to this, he has developed a series of paintings that delve into the relationship between nature and ordered chaos, reflecting his artistic exploration of balance and disruption.',
    'Currently a student of Cultural Management & Heritage Preservation at the Museum of Art of Lima (MALI), he is driven by the desire to give architecture an artistic voice — reimagining spaces not just as structures, but as cultural narratives. His passions orbit around curation, exhibition design, and cultural activism, especially within Latin America, a region where heritage is not just preserved but lived every day.',
    'Expanding his horizons, Muaaz is also learning Italian, his fourth language, with the aim of building professional connections in Italy and immersing himself in its rich traditions of heritage, preservation, and cultural development.',
    'For Muaaz, design is more than making; it\'s about bringing concepts to life and inviting others to step inside them.',
  ]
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
      bio: (prismic.asText(doc.data.bio as any) || '').split('\n\n').filter(Boolean)
    }
  } catch {
    return STATIC_ABOUT
  }
}
