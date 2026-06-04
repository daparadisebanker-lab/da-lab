<template>
  <header class="nav">
    <NuxtLink to="/" class="nav-logo">
      <span class="nav-logo-text">Muhammad Muaaz</span>
    </NuxtLink>
    <nav class="nav-links">
      <NuxtLink to="/#works" class="nav-link">Works</NuxtLink>
      <NuxtLink to="/about"  class="nav-link">About</NuxtLink>
      <NuxtLink to="/#contact" class="nav-link">Contact</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 2.5rem;
  background: rgba(250, 250, 248, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid #ebebe9;
}
.nav-logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: opacity 0.2s;
}
.nav-logo:hover { opacity: 0.5; }
.nav-logo-text {
  font-size: 0.65rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #0d0d0d;
  font-family: 'Space Grotesk', sans-serif;
}

.nav-links { display: flex; gap: 2rem; }
.nav-link {
  font-size: 0.62rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #b0b0ae;
  text-decoration: none;
  transition: color 0.2s;
}
.nav-link:hover,
.nav-link.router-link-active { color: #0d0d0d; }
</style>
