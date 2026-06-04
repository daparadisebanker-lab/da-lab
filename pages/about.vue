<script setup lang="ts">
const about = await useAbout()
useHead({ title: 'About — DA LAB' })

const disciplines = [
  { num: '01', label: 'Spray Paint & Graffiti' },
  { num: '02', label: 'Illustration' },
  { num: '03', label: 'Ceramics & Sculpture' },
  { num: '04', label: 'Mixed Media & Painting' },
  { num: '05', label: 'Analog Photography' },
  { num: '06', label: 'Exhibition Design' },
  { num: '07', label: 'Cultural Curation' },
  { num: '08', label: 'Wearable Art' },
]
</script>

<template>
  <div class="page">

    <!-- ── HERO (mirrors index layout) ─────────────────────────── -->
    <section class="hero">

      <!-- Vertical index label -->
      <div class="hero-index">
        <span class="v-text">Biography</span>
        <span class="v-text">2024—26</span>
      </div>

      <!-- Left: name in hero scale -->
      <div class="hero-left fade-up">
        <p class="eyebrow">Muhammad Muaaz</p>
        <h1 class="hero-name">About.</h1>
      </div>

      <!-- Right: role + first bio paragraph + photo -->
      <div class="hero-right fade-up-2">
        <p class="hero-role">Multi-disciplinary<br>Designer &amp; Artist</p>
        <p class="hero-bio">{{ about.statement[0] }}</p>
        <a href="#biography" class="cta">Read More ↓</a>
      </div>

      <!-- Bottom rule -->
      <div class="hero-rule fade-up-3">
        <span class="rule-line" />
        <span class="rule-text">Lima, Peru</span>
      </div>
    </section>

    <!-- ── PHOTO + BIO SPLIT ─────────────────────────────────────── -->
    <section id="biography" class="bio-section">

      <!-- Photo column -->
      <div class="photo-col">
        <div class="photo-wrap">
          <img :src="about.photo" alt="Muhammad Muaaz" class="photo" />
        </div>
        <div class="photo-meta">
          <span class="meta-name">Muhammad Muaaz</span>
          <span class="meta-loc">Lima, Peru — 2026</span>
        </div>
      </div>

      <!-- Bio column -->
      <div class="bio-col">
        <div class="bio-header">
          <span class="section-tag">Biography</span>
          <div class="section-line" />
        </div>

        <div class="bio-paragraphs">
          <p
            v-for="(para, i) in about.statement.slice(1)"
            :key="`s-${i}`"
            class="bio-para"
            :class="{ 'first': i === 0 }"
          >
            {{ para }}
          </p>

          <div class="bio-sub-header">
            <span class="section-tag">Biography</span>
            <div class="section-line" />
          </div>

          <p
            v-for="(para, i) in about.bio"
            :key="`b-${i}`"
            class="bio-para bio-para--secondary"
          >
            {{ para }}
          </p>
        </div>

        <!-- Credentials -->
        <div class="credentials">
          <div class="cred" v-for="c in credentials" :key="c.label">
            <span class="cred-label">{{ c.label }}</span>
            <span class="cred-value">{{ c.value }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── PULL QUOTE ───────────────────────────────────────────── -->
    <div class="quote-block">
      <p class="quote-text">
        "Design is more than making;<br>it's about bringing concepts to life<br>and inviting others to step inside them."
      </p>
      <span class="quote-dash">— Muhammad Muaaz</span>
    </div>

    <!-- ── DISCIPLINES ──────────────────────────────────────────── -->
    <section class="practice-section">
      <div class="practice-head">
        <h2 class="practice-title">Practice</h2>
        <p class="practice-sub">Areas of work</p>
      </div>
      <ul class="practice-list">
        <li v-for="d in disciplines" :key="d.num" class="practice-item">
          <span class="p-num">{{ d.num }}</span>
          <span class="p-label">{{ d.label }}</span>
          <span class="p-arrow">→</span>
        </li>
      </ul>
    </section>

    <!-- ── CTA ROW ──────────────────────────────────────────────── -->
    <div class="cta-row">
      <NuxtLink to="/" class="cta-link">← View Works</NuxtLink>
      <a href="mailto:daparadisebanker@gmail.com" class="cta-link">
        Get in Touch ↗
      </a>
    </div>

    <!-- ── FOOTER ───────────────────────────────────────────────── -->
    <footer class="footer">
      <span>Muhammad Muaaz</span>
      <span>© 2026</span>
    </footer>

  </div>
</template>

<script lang="ts">
const credentials = [
  { label: 'Based',                  value: 'Lima, Peru' },
  { label: 'Professional Experience', value: 'Paradise Education Group — Head of Research and Innovation' },
  { label: 'Education',              value: 'Cambridge A-Level Art & Design' },
  { label: 'Languages',              value: 'Urdu · Spanish · English · Italian' },
  { label: 'Currently Applying',     value: 'NABA Milan — BA Painting and Visual Arts' },
]
</script>

<style scoped>
/* ── Base ── */
.page { background: #fafaf8; min-height: 100vh; color: #0d0d0d; padding-top: 5rem; }

/* ── Hero ── */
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
  grid-column: 1;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.5rem;
  padding-bottom: 0.5rem;
}
.v-text {
  writing-mode: vertical-rl;
  font-size: 0.55rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #d0d0ce;
}

.hero-left {
  grid-column: 2;
  grid-row: 1;
  align-self: end;
}
.eyebrow {
  font-size: 0.65rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #b0b0ae;
  margin-bottom: 0.75rem;
}
.hero-name {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(7rem, 20vw, 24rem);
  line-height: 0.85;
  color: #0d0d0d;
  letter-spacing: -0.01em;
}

.hero-right {
  grid-column: 3;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2rem;
  padding-bottom: 0.5rem;
}
.hero-role {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem;
  letter-spacing: 0.08em;
  color: #d0d0ce;
  line-height: 1.2;
}
.hero-bio {
  font-size: 0.72rem;
  color: #444;
  line-height: 1.9;
  border-left: 1px solid #1a1a1a;
  padding-left: 1rem;
  max-width: 32rem;
}

.hero-rule {
  grid-column: 1 / -1;
  grid-row: 2;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid #111;
}
.rule-line { flex: 1; height: 1px; background: #111; }
.rule-text {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #d0d0ce;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #555;
  text-decoration: none;
  border: 1px solid #1a1a1a;
  padding: 0.7rem 1.25rem;
  transition: border-color 0.3s, color 0.3s;
  align-self: flex-start;
}
.cta:hover { border-color: #f0ede8; color: #f0ede8; }

/* ── Bio section ── */
.bio-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  padding: 5rem 2.5rem;
  border-top: 1px solid #111;
}
@media (min-width: 900px) {
  .bio-section {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 6rem;
    align-items: start;
  }
}

/* Photo */
.photo-col { display: flex; flex-direction: column; gap: 0; }
.photo-wrap { overflow: hidden; }
.photo {
  display: block;
  width: 100%;
  height: auto;
  filter: grayscale(20%);
  transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s;
}
.photo-wrap:hover .photo { transform: scale(1.02); filter: grayscale(0%); }
.photo-meta {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #111;
}
.meta-name, .meta-loc {
  font-size: 0.55rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #d0d0ce;
}

/* Bio col */
.bio-col { display: flex; flex-direction: column; gap: 2.5rem; }
.bio-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.section-tag {
  font-size: 0.55rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: #d0d0ce;
  white-space: nowrap;
}
.section-line { flex: 1; height: 1px; background: #111; }

.bio-paragraphs { display: flex; flex-direction: column; gap: 1.4rem; }
.bio-para {
  font-size: 0.82rem;
  line-height: 1.95;
  color: #555;
}
.bio-para.first { color: #777; }
.bio-para--secondary { color: #888; font-size: 0.78rem; }
.bio-sub-header {
  display: flex; align-items: center; gap: 1.5rem;
  padding-top: 0.5rem;
}
.bio-sub-header .section-tag { white-space: nowrap; }
.bio-sub-header .section-line { flex: 1; height: 1px; background: #111; }
.bio-para.first::first-letter {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 4rem;
  line-height: 0.75;
  float: left;
  margin: 0.1rem 0.2rem 0 0;
  color: #0d0d0d;
}

/* Credentials */
.credentials {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border-top: 1px solid #111;
}
.cred {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid #0e0e0e;
}
.cred:nth-child(odd) { padding-right: 1.5rem; }
.cred-label {
  font-size: 0.5rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #222;
}
.cred-value { font-size: 0.68rem; color: #444; }

/* ── Pull quote ── */
.quote-block {
  padding: 5rem 2.5rem;
  border-top: 1px solid #111;
  border-bottom: 1px solid #111;
}
.quote-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2rem, 4.5vw, 5.5rem);
  line-height: 1.1;
  color: #1c1c1c;
  letter-spacing: 0.02em;
  margin-bottom: 1.5rem;
}
.quote-dash {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #222;
}

/* ── Practice ── */
.practice-section {
  padding: 4rem 2.5rem 5rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}
@media (min-width: 768px) {
  .practice-section { grid-template-columns: 14rem 1fr; gap: 4rem; align-items: start; }
}
.practice-head { display: flex; flex-direction: column; gap: 0.5rem; }
.practice-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 3rem;
  color: #0d0d0d;
  letter-spacing: 0.04em;
}
.practice-sub {
  font-size: 0.55rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #d0d0ce;
}

.practice-list { list-style: none; }
.practice-item {
  display: grid;
  grid-template-columns: 2.5rem 1fr auto;
  align-items: center;
  padding: 0.85rem 0;
  border-bottom: 1px solid #0e0e0e;
  transition: border-color 0.2s;
}
.practice-item:hover { border-color: #1e1e1e; }
.practice-item:hover .p-label { color: #f0ede8; }
.practice-item:hover .p-arrow { color: #333; }
.p-num { font-size: 0.5rem; letter-spacing: 0.2em; color: #1e1e1e; }
.p-label {
  font-size: 0.8rem;
  color: #b0b0ae;
  transition: color 0.2s;
}
.p-arrow { font-size: 0.7rem; color: #161616; transition: color 0.2s; }

/* ── CTA row ── */
.cta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.75rem 2.5rem;
  border-top: 1px solid #111;
}
.cta-link {
  font-size: 0.6rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #333;
  text-decoration: none;
  transition: color 0.2s;
}
.cta-link:hover { color: #f0ede8; }

/* ── Footer ── */
.footer {
  border-top: 1px solid #0e0e0e;
  padding: 1.5rem 2.5rem;
  display: flex;
  justify-content: space-between;
  font-size: 0.55rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #1e1e1e;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero {
    grid-template-columns: 0 1fr;
  }
  .hero-index { display: none; }
  .hero-left { grid-column: 1 / -1; }
  .hero-right { grid-column: 1 / -1; grid-row: 2; }
  .hero-rule { grid-column: 1 / -1; }
}
</style>
