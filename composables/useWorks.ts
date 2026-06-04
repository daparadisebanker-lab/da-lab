export type WorkCategory = 'photography' | '2d' | '3d' | 'sketches'
export type WorkSubcategory = 'exhibition-design' | 'illustration' | 'digital-illustration' | null

export interface Work {
  id: string
  src: string
  title: string
  year: string
  category: WorkCategory
  subcategory?: WorkSubcategory
  description: string
}

// Order is intentional: each row alternates colour weight for balanced grid rhythm.
// Featured (span-2) items: 003, 004, 013, 015, 017, 021
export const useWorks = () => {
  const works: Work[] = [
    // ── Row 1: rich ★ | light ───────────────────────────────────────────
    {
      id: '003', title: 'Marigold Suspension', year: '2024',
      src: '/images/20260603_161908_0003-2.jpg', category: '2d',
      description: "Marigold petals caught in the act of \"falling\" — which is to say, the act of becoming permanent. Spray paint renders the atmosphere as something between memory and weather, a gradient that refuses to settle. The work asks what it means for something organic to be suspended, archived mid-decay by the hand of the artist.",
    },
    {
      id: '001', title: 'FORMA', year: '2024',
      src: '/images/20260603_161908_0001-2.jpg', category: 'photography',
      description: "A figure dressed in the \"language\" of travel and transformation — red hoodie, hand-painted leather, a wooden mask labeled FORMA — stands as both artifact and archaeologist. The luggage, marked by spray paint and time, reads less as cargo than as evidence: objects that have passed through something. Shot on film, the grain becomes part of the record.",
    },

    // ── Row 2: light | rich ★ ───────────────────────────────────────────
    {
      id: '009', title: 'Initial Meeting', year: '2024',
      src: '/images/20260603_161908_0009-2.jpg', category: 'sketches', subcategory: 'illustration',
      description: "AVANT GARDE in bubble letters looms over two figures whose colors — orange-yellow and black — read as a \"conversation\" between heat and its absence, presence and its shadow. The notation INITIAL MEETING 1:30PM treats a chance encounter as appointment, as covenant, as the precise moment before a language was invented. Oil pastel softens nothing: this is archaeology of a collaboration that hasn't finished yet.",
    },
    {
      id: '017', title: 'Una Semana Mezclada es un Laberinto', year: '2025',
      src: '/images/20260603_162749_0017-2.jpg', category: '2d',
      description: "\"Una Semana Mezclada\" — a mixed week, a labyrinth — and the work performs its title without apology, spray cans and graffiti explosions and the DA LAB tag locked in a composition that is organized precisely because it looks like it isn't. This is what contained energy looks like: not calm, but structured tension, a week's worth of frequency compressed into one frame.",
    },

    // ── Row 3: dark | light | rich ──────────────────────────────────────
    {
      id: '023', title: 'Crown Signal', year: '2025',
      src: '/images/sculpture-01.jpg', category: '3d',
      description: "A vessel — or a head, or both — caught mid-burial in the geological record of \"now.\" The lower body is sealed beneath centuries of accumulated surface: cracked impasto like lava that cooled too fast, a skin of cream and obsidian remembering every pressure it absorbed. At the crown, a band of yellow-green paint erupts with the precision of a signal flare — \"color\" as survival, as the last frequency transmitted before submersion.",
    },
    {
      id: '005', title: 'Certified Fuel', year: '2024',
      src: '/images/20260603_161908_0005-2.jpg', category: '2d',
      description: "\"Certified Fuel\" is a proposition: that the creative act — tagged, poured, crashing — is its own grade of energy, independently verified. The DA LAB bottle tips like a relic being offered to the wave it produces, graffiti letterforms standing as witnesses on the margins. Ink and colored pencil hold the line between illustration and declaration.",
    },
    {
      id: '018', title: 'S (Fired)', year: '2025',
      src: '/images/270417BC-4157-4DA0-8064-84F65920F843.JPG', category: '3d',
      description: "The bowl holds a single \"S\" the way a ruin holds a name — partially, with authority. The red glaze is molten memory, a surface that looks like it arrived from somewhere older than the kiln. DA LAB pressed into the clay is less signature than excavation marker: someone was here, and left the ground changed.",
    },

    // ── Row 3b: digital illustration — inserted between rows 3 and 4 ───
    {
      id: '026', title: 'VIZIONE', year: '2025',
      src: '/images/digital-01.png', category: '2d', subcategory: 'digital-illustration',
      description: "\"VIZIONE\" — vision rendered as creature, as frequency, as DA LAB tag on a field of blue. The figure's binocular eyes and grille-mouth read less as anatomy than as hardware: a device for perceiving what others filter out. Digital linework at the scale of a poster, the color of a signal.",
    },
    {
      id: '027', title: 'DA MUSE', year: '2025',
      src: '/images/digital-02.png', category: '2d', subcategory: 'digital-illustration',
      description: "A robed figure stands six heads tall against saturated yellow — proportions borrowed from devotional painting, dressed in the vocabulary of the street. \"SKECH N NOTES\" in red declares the category even as the work exceeds it: this is not a sketch but a manifesto, a figure who is also a method. \"You Are De Muse, Do Muse De Roots\" runs the border like a chant.",
    },

    // ── Row 4: rich ★ | teal ────────────────────────────────────────────
    {
      id: '004', title: 'Corrupted Threshold', year: '2024',
      src: '/images/20260603_161908_0004-2.jpg', category: '2d',
      description: "A \"doorway\" that leads nowhere, or everywhere — the rectangular void at the center functions as both portal and erasure, the kind of threshold that corrupted files and ancient ruins share equally. Orange-red heat presses in from all sides while blue splatter reads as interference, signal noise from another frequency. What the void absorbs, it also preserves.",
    },
    {
      id: '016', title: 'Knowledge is Power', year: '2025',
      src: '/images/20260603_162749_0016-2.jpg', category: 'sketches', subcategory: 'illustration',
      description: "The currency note at the center — DA LAB / 100,000,000 / Knowledge is Power — doesn't parody money so much as propose a new \"denomination,\" one where cultural production sets the exchange rate. Surrounding vignettes of a tagged car, a thought bubble, a top-hat character form the \"economy\" this note circulates within, a world where the tender is ideas and the mint is the sketchbook. Teal ink makes the whole thing feel simultaneously official and submerged.",
    },

    // ── Row 5: color | rich ★ ───────────────────────────────────────────
    {
      id: '007', title: 'CARTORAMA', year: '2024',
      src: '/images/20260603_161908_0007-2.jpg', category: 'sketches', subcategory: 'illustration',
      description: "The figure at the center doesn't look at you — they look into the book, one eye visible, the other already somewhere else, absorbed into the \"archive\" of layered panels and phantom gallery walls surrounding them. CARTORAMA floats top-left like a classification system that refuses to classify, a genre-tag applied to a world that predates genre. The trophy isn't a reward here; it's a \"relic,\" cast in yellow beside an animal that may be totem or witness.",
    },
    {
      id: '015', title: 'This Is Why I Believe I Should Go Live in Paris', year: '2024',
      src: '/images/20260603_162749_0015-2.jpg', category: '2d',
      description: "Paris as \"concept\" — the city named at the top of the page functions less as destination than as pressure, a belief system dense enough to fill a journal. The handwritten text is the archaeological layer; the green and red explosions are what happens when feeling outpaces language. July 2024 as timestamp, as proof of life, as the date a decision started forming.",
    },

    // ── Row 6: dark | light | yellow ────────────────────────────────────
    {
      id: '024', title: 'Epoch', year: '2025',
      src: '/images/sculpture-02.jpg', category: '3d',
      description: "What the earth produces when left unsupervised: a monolith the size of a brick, the weight of an epoch. Yellow, black, and dark brown accumulate in cascading strata — not applied, but deposited, the way sediment claims what time no longer needs. This is \"painting\" archaeologized, the gesture of the hand preserved in drip and gravity, legible only to those willing to read ruin as language.",
    },
    {
      id: '002', title: 'LEGACY', year: '2024',
      src: '/images/20260603_161908_0002-2.jpg', category: 'photography',
      description: "LEGACY, rendered in red across denim, is not a statement so much as a question the garment asks of whoever wore it. The paint splatter is accidental archive — each mark a timestamp without a date. The smiley pin and the silver medal hold their positions like footnotes in a language still being written.",
    },
    {
      id: '006', title: 'CC', year: '2024',
      src: '/images/20260603_161908_0006-2.jpg', category: 'sketches', subcategory: 'exhibition-design',
      description: "A coffin — or what we're calling a \"vessel\" — drawn in drafting-precise perspective, its lid pried open to expose an interior of green organic mass, as though the structure itself has been colonized by time. The red aura encircling it reads less as decoration than as evidence: a force field left behind by an object that once held something sacred. Signed DA LAB / CC, this is an \"excavation\" rendered before the dig.",
    },

    // ── Row 7: rich ★ | light ───────────────────────────────────────────
    {
      id: '013', title: 'Three Systems', year: '2025',
      src: '/images/20260603_162749_0013-2.jpg', category: '2d',
      description: "A \"collage\" in the truest sense — not assemblage for aesthetics but evidence, a crime scene of influences and intentions laid bare. The marigold photograph, the pennant's diagonal authority, the lotus watercolor with its DA LAB tag: three systems of meaning that arrive at the same surface and negotiate territory. Nothing is background here; everything is arguing.",
    },
    {
      id: '011', title: 'We Become Who We Model', year: '2024',
      src: '/images/20260603_161908_0011-2.jpg', category: 'sketches',
      description: "The painted vessel floats on its black band like an \"object lesson\" — something held up for inspection between two competing inscriptions: WE BECOME WHO WE MODEL on the left, CUZ HUMBLE... CUZ WE NEED TO STOP PREACHING below. The gouache form is simultaneously trophy, urn, and counterargument, suspended between what we inherit and what we refuse. Humility here is not a virtue — it's a \"material.\"",
    },

    // ── Row 8: green | light | light ────────────────────────────────────
    {
      id: '025', title: 'Origin', year: '2025',
      src: '/images/sculpture-03.jpg', category: '3d',
      description: "The largest form holds the most silence — an asymmetric mass where yellow-green and forest green layer into something almost biological, almost breathing. Where the paint thins, the raw clay or stone beneath asserts itself as negative space, as \"origin,\" the untouched surface functioning as punctuation within the composition. It does not imitate moss or growth; it has simply arrived at the same conclusion.",
    },
    {
      id: '014', title: 'Cardigan 1', year: '2025',
      src: '/images/20260603_162749_0014-2.jpg', category: 'sketches', subcategory: 'illustration',
      description: "CARDIGAN 1 is annotated the way a building is annotated — reverse collar, embroidery zones, collection patch — each notation treating fabric as \"load-bearing structure,\" the garment as a thing you inhabit rather than wear. The DA LAB cursive below functions as both signature and certification, the way an architect stamps a drawing before it becomes real. This is fashion at the moment it becomes \"architecture.\"",
    },
    {
      id: '022', title: 'S (Unfired)', year: '2025',
      src: '/images/IMG_9834.JPG', category: '3d',
      description: "Before the fire, the object is still negotiating what it wants to be. Raw terracotta, soft edges, the \"S\" and DA LAB imprint sitting in the surface like impressions in wet sand — present, but not yet permanent. Paired with S (Fired), this work insists that \"finished\" is just one moment in a longer conversation between maker and material.",
    },

    // ── Row 9: light | light | light ────────────────────────────────────
    {
      id: '010', title: 'The Path 2 Unlocking Greatness', year: '2024',
      src: '/images/20260603_161908_0010-2.jpg', category: 'sketches',
      description: "Three red curves cut across stone or seed forms like the memory of a hand still in motion, gesturing toward something the pencil couldn't fully contain. THE PATH 2 UNLOCKING GREATNESS fills the margins in bubble lettering — not as slogan but as \"structural annotation,\" the manifesto embedded in the blueprint. This is what 3am looks like when it's also an architectural drawing.",
    },
    {
      id: '012', title: 'DJs Are Modern Anthropologists', year: '2025',
      src: '/images/20260603_162749_0012-2.jpg', category: 'sketches', subcategory: 'exhibition-design',
      description: "\"DJs Are Modern Anthropologists\" — the title arrives before the architecture does, framing the pavilion sketch not as a building but as a thesis. The structure blends two cultures using reflection and contrast the way a DJ's mixing console blends frequencies: the library and the coffee shop as turntables, the mirror as the crowd. This is \"design\" as cultural diplomacy drawn at the edge of legibility.",
    },
    {
      id: '019', title: 'Rotating Sculpture', year: '2025',
      src: '/images/IMG_5423.jpg', category: 'sketches',
      description: "The idea arrives before the object: ROTATING SCULPTURE in bubble letters headers a technical diagram — Side A abstraction, Side B, LED layout, golden layer — treating a rock on a spinning platform as both scientific instrument and \"philosophical proposal.\" The spray paint doesn't finish the drawing; it \"activates\" it, the way a fog of time settles over something that hasn't eroded yet. This is the notation of an artwork that is already, in this form, complete.",
    },

    // ── Row 10: light | rich ★ ───────────────────────────────────────────
    {
      id: '020', title: 'Project Icon Workshop #1', year: '2024',
      src: '/images/IMG_5439.jpg', category: 'sketches',
      description: "A performance philosophy written at 3:00am in dense capitals is also a \"score\" — Project Icon Workshop #1 as both curriculum and ritual, the tent sketch at the bottom anchoring the text in a geography that is simultaneously nowhere and everywhere a crowd has gathered. Signed with a time rather than a name, this page treats the act of writing as the \"exhibition,\" the handwritten program as primary artifact. Legacy here isn't claimed — it's rehearsed.",
    },
    {
      id: '021', title: 'Glam Initiation', year: '2025',
      src: '/images/IMG_5440.jpg', category: 'sketches',
      description: "\"Glam Initiation\" is both ceremony and architecture — the space plan for a room that doesn't exist yet, organized around the logic of a DJ's mixing console applied to cultural encounter. \"Wings Shouldn't Cut Roots\": the title floats above the diagram like a constraint the design must prove wrong, a brief that demands the structure hold contradiction. This is the point where \"exhibition design\" and ritual become indistinguishable.",
    },
  ]

  return { works }
}
