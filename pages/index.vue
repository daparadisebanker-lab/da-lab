<script setup lang="ts">
import type { WorkCategory, WorkSubcategory } from '~/composables/useWorks'

const { works } = useWorks()

type FilterValue = 'all' | WorkCategory | `sketches:${NonNullable<WorkSubcategory>}`

const active = ref<FilterValue>('all')

const topFilters = [
  { label: 'All',              value: 'all' as FilterValue,          count: () => works.length },
  { label: '2D',               value: '2d' as FilterValue,           count: () => works.filter(w => w.category === '2d').length },
  { label: '3D',               value: '3d' as FilterValue,           count: () => works.filter(w => w.category === '3d').length },
  { label: 'Photography',      value: 'photography' as FilterValue,  count: () => works.filter(w => w.category === 'photography').length },
  { label: 'Sketches & Notes', value: 'sketches' as FilterValue,     count: () => works.filter(w => w.category === 'sketches').length },
]

const sketchSubFilters = [
  { label: 'All Sketches',      value: 'sketches' as FilterValue },
  { label: 'Exhibition Design', value: 'sketches:exhibition-design' as FilterValue },
  { label: 'Illustration',      value: 'sketches:illustration' as FilterValue },
]

const twoDSubFilters = [
  { label: 'All 2D',                value: '2d' as FilterValue },
  { label: 'Digital Illustration',  value: '2d:digital-illustration' as FilterValue },
]

const showSketchSub = computed(() =>
  ['sketches', 'sketches:exhibition-design', 'sketches:illustration'].includes(active.value)
)

const show2DSub = computed(() =>
  ['2d', '2d:digital-illustration'].includes(active.value)
)

const visible = computed(() => {
  if (active.value === 'all') return works
  if (active.value === 'sketches') return works.filter(w => w.category === 'sketches')
  if (active.value === 'sketches:exhibition-design') return works.filter(w => w.subcategory === 'exhibition-design')
  if (active.value === 'sketches:illustration') return works.filter(w => w.subcategory === 'illustration')
  if (active.value === '2d') return works.filter(w => w.category === '2d')
  if (active.value === '2d:digital-illustration') return works.filter(w => w.subcategory === 'digital-illustration')
  return works.filter(w => w.category === active.value)
})

const hoverLabel = (w: typeof works[0]) => {
  if (w.subcategory === 'digital-illustration') return 'Digital Illustration'
  if (w.subcategory === 'exhibition-design') return 'Exhibition Design'
  if (w.subcategory === 'illustration') return 'Illustration'
  const map: Record<string, string> = {
    photography: 'Photography', '2d': '2D',
    '3d': '3D', sketches: 'Sketches & Notes',
  }
  return map[w.category] || w.category
}

// Works that span 2 columns — choreographed for row-level colour balance
const featured = new Set(['003', '004', '013', '015', '017', '021'])
// Works shot on white/light backgrounds — give them internal padding
const lightBg = (w: typeof works[0]) =>
  ['photography', '3d', 'sketches'].includes(w.category)

const marqueeItems = [
  '2D', '3D', 'Photography', 'Sketches & Notes',
  'Exhibition Design', 'Illustration', 'Mixed Media', 'Cultural Curation',
  '2D', '3D', 'Photography', 'Sketches & Notes',
  'Exhibition Design', 'Illustration', 'Mixed Media', 'Cultural Curation',
]
</script>

<template>
  <div class="page">

    <!-- WORKS -->
    <section id="works" class="works works--top">
      <div class="works-head">
        <div class="works-head-left">
          <span class="section-idx">02</span>
          <h2 class="works-title">Selected<br>Works</h2>
        </div>
        <div class="works-head-right">
          <span class="works-meta">{{ visible.length }} / {{ works.length }}</span>
          <p class="works-desc">An ongoing body of work across painting, sculpture, ceramics, analog photography, and design process.</p>
        </div>
      </div>

      <!-- Filters -->
      <div class="filter-bar">
        <div class="filter-group">
          <button
            v-for="f in topFilters" :key="f.value"
            class="filter-btn"
            :class="{ active: active === f.value || (f.value === 'process' && showProcessSub) }"
            @click="active = f.value"
          >
            {{ f.label }}<sup class="filter-sup">{{ f.count() }}</sup>
          </button>
        </div>
        <Transition name="sub">
          <div v-if="show2DSub" class="filter-group sub-group">
            <button
              v-for="f in twoDSubFilters" :key="f.value"
              class="filter-btn sub"
              :class="{ active: active === f.value }"
              @click="active = f.value"
            >{{ f.label }}</button>
          </div>
        </Transition>
        <Transition name="sub">
          <div v-if="showSketchSub" class="filter-group sub-group">
            <button
              v-for="f in sketchSubFilters" :key="f.value"
              class="filter-btn sub"
              :class="{ active: active === f.value }"
              @click="active = f.value"
            >{{ f.label }}</button>
          </div>
        </Transition>
      </div>

      <!-- Grid -->
      <div class="grid">
        <NuxtLink
          v-for="(work, i) in visible" :key="work.id"
          :to="`/works/${work.id}`"
          class="card"
          :class="{ 'card--large': featured.has(work.id), 'card--padded': lightBg(work) }"
        >
          <div class="card-number">{{ work.id }}</div>
          <div class="card-img-wrap">
            <img :src="work.src" :alt="work.title" :loading="i < 4 ? 'eager' : 'lazy'" class="card-img" />
          </div>
          <div class="card-info">
            <span class="card-title">{{ work.title }}</span>
            <span class="card-cat">{{ hoverLabel(work) }}</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="contact">
      <div class="contact-inner">
        <div class="contact-left">
          <span class="section-idx dim">04</span>
          <p class="contact-label">Get in touch</p>
        </div>
        <div class="contact-right">
          <h2 class="contact-title">Let's<br>talk.</h2>
          <a href="mailto:daparadisebanker@gmail.com" class="contact-link">
            daparadisebanker@gmail.com <span>↗</span>
          </a>
        </div>
      </div>
    </section>

    <footer class="footer">
      <span>DA LAB — Muhammad Muaaz</span>
      <span>© 2026</span>
    </footer>
  </div>
</template>

<style scoped>
.page { background: #fafaf8; min-height: 100vh; color: #0d0d0d; }

/* Hero */
.hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 3rem 1fr 1fr;
  grid-template-rows: 1fr auto;
  gap: 0 3rem;
  padding: 6rem 2.5rem 2.5rem;
  align-items: end;
}
.hero-index {
  grid-column: 1; grid-row: 1;
  display: flex; flex-direction: column; justify-content: flex-end;
  gap: 0.5rem; padding-bottom: 0.5rem;
}
.v-text {
  writing-mode: vertical-rl;
  font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: #d8d8d5;
}
.hero-left { grid-column: 2; grid-row: 1; align-self: end; }
.eyebrow { font-size: 0.65rem; letter-spacing: 0.3em; text-transform: uppercase; color: #b0b0ae; margin-bottom: 0.75rem; }
.hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(7rem, 20vw, 24rem);
  line-height: 0.85; color: #0d0d0d; letter-spacing: -0.01em;
}
.hero-right {
  grid-column: 3; grid-row: 1;
  display: flex; flex-direction: column; justify-content: flex-end;
  gap: 2rem; padding-bottom: 0.5rem;
}
.hero-role {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem; letter-spacing: 0.08em; color: #d0d0ce; line-height: 1.2;
}
.hero-statement {
  font-size: 0.75rem; color: #aaa; line-height: 1.9;
  border-left: 1px solid #e8e8e5; padding-left: 1rem;
}
.hero-rule {
  grid-column: 1 / -1; grid-row: 2;
  display: flex; align-items: center; gap: 1.5rem;
  padding-top: 2rem; margin-top: 2rem; border-top: 1px solid #e8e8e5;
}
.rule-line { flex: 1; height: 1px; background: #e8e8e5; }
.rule-count { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: #ccc; }

.cta {
  display: inline-flex; align-items: center; gap: 0.75rem;
  font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: #aaa; text-decoration: none;
  border: 1px solid #e0e0de; padding: 0.7rem 1.25rem;
  transition: border-color 0.3s, color 0.3s; align-self: flex-start;
}
.cta:hover { border-color: #0d0d0d; color: #0d0d0d; }

/* Marquee */
.marquee-wrap {
  overflow: hidden;
  border-top: 1px solid #f0f0ee; border-bottom: 1px solid #f0f0ee;
  padding: 0.85rem 0;
}
.marquee-item {
  display: inline-flex; align-items: center; gap: 1rem; padding: 0 1rem;
  font-size: 0.55rem; letter-spacing: 0.4em; text-transform: uppercase;
  color: #d8d8d5; white-space: nowrap;
}
.marquee-item em { font-style: normal; color: #e8e8e5; }

/* Works */
.works { padding: 5rem 2.5rem 8rem; }
.works--top { padding-top: 7rem; }
.works-head {
  display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;
  align-items: start; margin-bottom: 3rem;
  padding-bottom: 2.5rem; border-bottom: 1px solid #e8e8e5;
}
.works-head-left { display: flex; flex-direction: column; gap: 0.75rem; }
.section-idx { font-size: 0.55rem; letter-spacing: 0.4em; color: #ccc; }
.section-idx.dim { color: #ddd; }
.works-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 5rem); line-height: 0.9; color: #0d0d0d; letter-spacing: 0.03em;
}
.works-head-right { display: flex; flex-direction: column; gap: 1rem; padding-top: 0.5rem; }
.works-meta { font-size: 0.55rem; letter-spacing: 0.35em; color: #ccc; }
.works-desc { font-size: 0.72rem; color: #aaa; line-height: 1.85; max-width: 28rem; }

/* Filters */
.filter-bar { margin-bottom: 2.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
.filter-group { display: flex; flex-wrap: wrap; gap: 0.2rem; }
.sub-group { padding-left: 1rem; }
.filter-btn {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.58rem; letter-spacing: 0.2em; text-transform: uppercase;
  padding: 0.4rem 0.9rem; border: 1px solid #e0e0de;
  background: transparent; color: #bbb; cursor: pointer; transition: all 0.2s;
}
.filter-btn:hover { border-color: #c0c0be; color: #666; }
.filter-btn.active { border-color: #0d0d0d; color: #0d0d0d; }
.filter-btn.sub { font-size: 0.52rem; border-color: #ebebea; color: #d0d0ce; }
.filter-btn.sub:hover { border-color: #d0d0ce; color: #888; }
.filter-btn.sub.active { border-color: #888; color: #555; }
.filter-sup { margin-left: 0.35rem; font-size: 0.45rem; opacity: 0.4; vertical-align: super; }
.sub-enter-active, .sub-leave-active { transition: all 0.22s ease; }
.sub-enter-from, .sub-leave-to { opacity: 0; transform: translateY(-5px); }

/* Grid — CSS grid with intentional sizing */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 600px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 960px) { .grid { grid-template-columns: repeat(3, 1fr); } }

/* Featured works span 2 columns — large-format paintings breathe wide */
@media (min-width: 960px) { .card--large { grid-column: span 2; } }
@media (min-width: 600px) and (max-width: 959px) { .card--large { grid-column: span 2; } }

.card {
  position: relative; background: #fafaf8;
  text-decoration: none; display: flex; flex-direction: column;
  border: 1px solid #e8e8e5;
}

/* Light-background works (analog, ceramics, process on white paper) get padding */
.card--padded .card-img-wrap { padding: 1.25rem; background: #fafaf8; }
/* Rich-color works (spray paint, sculpture) bleed edge to edge */

.card-number {
  position: absolute; top: 0.75rem; left: 0.75rem; z-index: 2;
  font-family: monospace; font-size: 0.55rem; letter-spacing: 0.15em;
  color: #d0d0ce; transition: color 0.3s;
}
.card:hover .card-number { color: rgba(13,13,13,0.35); }
.card-img-wrap { overflow: hidden; flex: 1; display: flex; align-items: center; justify-content: center; }
.card-img {
  display: block; width: 100%; height: auto;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
/* Padded cards preserve natural size rather than stretching */
.card--padded .card-img { width: auto; max-width: 100%; max-height: 55vh; }
.card:hover .card-img { transform: scale(1.025); }

.card-info {
  padding: 0.65rem 0.75rem; display: flex; align-items: center;
  justify-content: space-between; border-top: 1px solid #eaeae8; gap: 0.5rem;
  background: #fafaf8;
}
.card-title {
  font-size: 0.62rem; letter-spacing: 0.05em; color: #aaa;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color 0.2s;
}
.card:hover .card-title { color: #0d0d0d; }
.card-cat {
  font-size: 0.48rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: #d8d8d5; white-space: nowrap; flex-shrink: 0;
}

/* Contact */
.contact { border-top: 1px solid #e8e8e5; padding: 5rem 2.5rem 4rem; }
.contact-inner { display: grid; grid-template-columns: auto 1fr; gap: 4rem; align-items: end; }
.contact-left { display: flex; flex-direction: column; gap: 0.5rem; }
.contact-label {
  font-size: 0.55rem; letter-spacing: 0.4em; text-transform: uppercase;
  color: #ccc; writing-mode: vertical-rl;
}
.contact-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(5rem, 14vw, 18rem); line-height: 0.85;
  color: #efefed; letter-spacing: -0.01em; user-select: none; margin-bottom: 2.5rem;
}
.contact-link {
  display: inline-flex; align-items: center; gap: 1rem;
  font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase;
  color: #aaa; text-decoration: none;
  border-bottom: 1px solid #e0e0de; padding-bottom: 0.5rem;
  transition: color 0.3s, border-color 0.3s;
}
.contact-link:hover { color: #0d0d0d; border-color: #0d0d0d; }

.footer {
  border-top: 1px solid #ebebea; padding: 1.5rem 2.5rem;
  display: flex; justify-content: space-between; align-items: center;
  font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; color: #ccc;
}

@media (max-width: 768px) {
  .hero { grid-template-columns: 0 1fr; }
  .hero-index { display: none; }
  .hero-left, .hero-right, .hero-rule { grid-column: 1 / -1; }
  .hero-right { grid-row: 2; flex-direction: row; flex-wrap: wrap; }
  .works-head { grid-template-columns: 1fr; }
  .contact-inner { grid-template-columns: 1fr; }
  .contact-left { display: none; }
}
</style>
