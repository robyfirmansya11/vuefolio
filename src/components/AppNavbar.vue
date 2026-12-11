<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <div class="navbar-shell">
      <div class="content flex w-full items-center justify-between py-4">
        <router-link class="brand-lockup flex items-center gap-3" to="/" @click="showMenu = false">
          <img
            :alt="$t('hero.name')"
            src="/roby-firmansyah.png"
            class="h-9 w-9 rounded-full object-cover object-top"
          />
          <span>Roby Firmansyah<span class="text-[#8052ff]">.</span></span>
        </router-link>

        <div class="flex items-center gap-3 sm:gap-5">
          <nav class="desktop-nav hidden items-center gap-6 md:flex">
            <router-link to="/">{{ $t('hero.home') }}</router-link>
            <router-link to="/#experience">{{ $t('experience.title') }}</router-link>
            <router-link to="/#projects">{{ $t('projects.title') }}</router-link>
            <router-link to="/#about">{{ $t('about.title') }}</router-link>
            <router-link to="/#contact">{{ $t('contact.title') }}</router-link>
          </nav>
          <LanguageSelector />
          <button
            class="menu-toggle grid md:hidden"
            type="button"
            :aria-expanded="showMenu"
            aria-controls="mobile-navigation"
            :aria-label="showMenu ? 'Close navigation menu' : 'Open navigation menu'"
            @click="showMenu = !showMenu"
          >
            <span v-if="!showMenu" aria-hidden="true">☰</span>
            <span v-else aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <nav
        v-if="showMenu"
        id="mobile-navigation"
        class="mobile-nav content flex flex-col gap-1 pb-5 md:hidden"
      >
        <router-link v-for="item in navigation" :key="item.to" :to="item.to" @click="showMenu = false">
          {{ item.label }}
        </router-link>
      </nav>
    </div>
    <button
      v-if="showMenu"
      class="menu-backdrop fixed inset-0 -z-10 h-screen w-screen"
      type="button"
      aria-label="Close navigation menu"
      @click="showMenu = false"
    ></button>
  </header>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageSelector from './LanguageSelector.vue'

const showMenu = ref(false)
const { t } = useI18n()
const navigation = computed(() => [
  { to: '/', label: t('hero.home') },
  { to: '/#experience', label: t('experience.title') },
  { to: '/#projects', label: t('projects.title') },
  { to: '/#about', label: t('about.title') },
  { to: '/#contact', label: t('contact.title') }
])
</script>

<style scoped>
.navbar-shell {
  background: rgb(0 0 0 / 88%);
  border-bottom: 1px solid rgb(255 255 255 / 7%);
}

.brand-lockup {
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  text-decoration: none;
}

.desktop-nav a,
.mobile-nav a {
  color: #9a9a9a;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-decoration: none;
  text-transform: uppercase;
  transition: color 180ms ease;
}

.desktop-nav a:hover,
.desktop-nav a.router-link-active,
.mobile-nav a:hover,
.mobile-nav a.router-link-active {
  color: #fff;
}

.mobile-nav a {
  padding: 0.75rem 0;
}

.menu-toggle {
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  color: #fff;
  font-size: 1.5rem;
}

.menu-backdrop {
  background: rgb(0 0 0 / 55%);
}
</style>
