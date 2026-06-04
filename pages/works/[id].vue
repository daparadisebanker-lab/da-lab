<script setup lang="ts">
const route = useRoute()
const { works } = useWorks()

const work = computed(() => works.find(w => w.id === route.params.id))
const index = computed(() => works.findIndex(w => w.id === route.params.id))
const prev = computed(() => works[index.value - 1] ?? null)
const next = computed(() => works[index.value + 1] ?? null)

if (!work.value) throw createError({ statusCode: 404, message: 'Work not found' })

useHead({ title: `${work.value?.title} — DA LAB` })

const categoryLabel: Record<string, string> = {
  photography: 'Photography',
  '2d': '2D',
  '3d': '3D',
  sketches: 'Sketches & Notes',
}
const subcategoryLabel: Record<string, string> = {
  'exhibition-design': 'Exhibition Design',
  illustration: 'Illustration',
  'digital-illustration': 'Digital Illustration',
}
const displayCategory = computed(() => {
  if (!work.value) return ''
  const sub = work.value.subcategory ? ` — ${subcategoryLabel[work.value.subcategory]}` : ''
  return `${categoryLabel[work.value.category]}${sub}`
})
</script>

<template>
  <div v-if="work" class="work-page">

    <div class="work-bar">
      <NuxtLink to="/" class="bar-back">← All Works</NuxtLink>
      <span class="bar-id">{{ work.id }} / {{ works.length }}</span>
    </div>

    <div class="work-layout">

      <!-- Image -->
      <div class="work-image-col">
        <div class="work-image-wrap">
          <img :src="work.src" :alt="work.title" class="work-image" />
        </div>
      </div>

      <!-- Info -->
      <div class="work-info-col">
        <div class="work-info-inner">

          <div class="work-header">
            <span class="work-category">{{ displayCategory }}</span>
            <span class="work-year">{{ work.year }}</span>
          </div>

          <h1 class="work-title">{{ work.title }}</h1>
          <div class="work-divider" />
          <p class="work-description">{{ work.description }}</p>

          <div class="work-meta">
            <div class="meta-item">
              <span class="meta-label">Artist</span>
              <span class="meta-value">Muhammad Muaaz</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Year</span>
              <span class="meta-value">{{ work.year }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Category</span>
              <span class="meta-value">{{ displayCategory }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Ref</span>
              <span class="meta-value">DA LAB — {{ work.id }}</span>
            </div>
          </div>
        </div>

        <div class="work-nav">
          <NuxtLink v-if="prev" :to="`/works/${prev.id}`" class="work-nav-btn">
            <span class="nav-arrow">←</span>
            <span class="nav-text">
              <span class="nav-label">Previous</span>
              <span class="nav-title">{{ prev.title }}</span>
            </span>
          </NuxtLink>
          <div v-else class="work-nav-btn disabled" />

          <NuxtLink v-if="next" :to="`/works/${next.id}`" class="work-nav-btn next">
            <span class="nav-text right">
              <span class="nav-label">Next</span>
              <span class="nav-title">{{ next.title }}</span>
            </span>
            <span class="nav-arrow">→</span>
          </NuxtLink>
          <div v-else class="work-nav-btn disabled" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.work-page { background: #fafaf8; min-height: 100vh; padding-top: 5rem; color: #0d0d0d; }

.work-bar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1.25rem 2.5rem; border-bottom: 1px solid #e8e8e5;
}
.bar-back {
  font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase;
  color: #bbb; text-decoration: none; transition: color 0.2s;
}
.bar-back:hover { color: #0d0d0d; }
.bar-id { font-size: 0.55rem; letter-spacing: 0.3em; color: #ccc; font-family: monospace; }

.work-layout { display: grid; grid-template-columns: 1fr; min-height: calc(100vh - 7rem); }
@media (min-width: 900px) { .work-layout { grid-template-columns: 1fr 1fr; } }

.work-image-col {
  position: sticky; top: 5rem; height: calc(100vh - 5rem);
  display: flex; align-items: center; justify-content: center;
  background: #f5f5f3; overflow: hidden; padding: 4rem;
  border-right: 1px solid #e8e8e5;
}
.work-image-wrap { width: 100%; max-height: 100%; display: flex; align-items: center; justify-content: center; }
.work-image { max-width: 100%; max-height: calc(100vh - 12rem); width: auto; height: auto; object-fit: contain; display: block; }

.work-info-col {
  display: flex; flex-direction: column; justify-content: space-between;
  border-left: 1px solid #e8e8e5; min-height: calc(100vh - 7rem);
}
.work-info-inner { padding: 3rem 2.5rem; flex: 1; }

.work-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.work-category { font-size: 0.58rem; letter-spacing: 0.3em; text-transform: uppercase; color: #bbb; }
.work-year { font-size: 0.58rem; letter-spacing: 0.2em; color: #ccc; }

.work-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 5.5rem); line-height: 0.92;
  color: #0d0d0d; letter-spacing: 0.02em; margin-bottom: 2rem;
}
.work-divider { width: 2rem; height: 1px; background: #e0e0de; margin-bottom: 2rem; }
.work-description { font-size: 0.85rem; line-height: 1.95; color: #888; margin-bottom: 3rem; max-width: 36rem; }

.work-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0; border-top: 1px solid #e8e8e5; }
.meta-item {
  display: flex; flex-direction: column; gap: 0.3rem;
  padding: 1rem 0; border-bottom: 1px solid #e8e8e5;
}
.meta-item:nth-child(odd) { padding-right: 2rem; }
.meta-label { font-size: 0.5rem; letter-spacing: 0.35em; text-transform: uppercase; color: #ccc; }
.meta-value { font-size: 0.72rem; color: #888; }

.work-nav { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid #e8e8e5; }
.work-nav-btn {
  display: flex; align-items: center; gap: 1rem;
  padding: 1.25rem 1.5rem; text-decoration: none; color: #bbb;
  transition: background 0.2s, color 0.2s;
}
.work-nav-btn:hover { background: #f5f5f3; color: #0d0d0d; }
.work-nav-btn.next { justify-content: flex-end; border-left: 1px solid #e8e8e5; }
.work-nav-btn.disabled { pointer-events: none; }
.nav-arrow { font-size: 1rem; flex-shrink: 0; }
.nav-text { display: flex; flex-direction: column; gap: 0.2rem; }
.nav-text.right { text-align: right; }
.nav-label { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; color: #ccc; }
.nav-title { font-size: 0.65rem; letter-spacing: 0.05em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 12rem; }

@media (max-width: 900px) {
  .work-image-col { position: relative; height: 60vw; min-height: 300px; }
  .work-info-col { border-left: none; border-top: 1px solid #e8e8e5; }
}
</style>
