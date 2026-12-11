<template>
  <section id="about" name="about" class="about-section">
    <div class="content">
      <h1 class="section__title">{{ $t('about.title') }}</h1>
      <div class="about-intro mb-14 grid items-center gap-8 md:grid-cols-[190px_1fr] md:gap-12">
        <img
          src="/roby-firmansyah.png"
          class="mx-auto h-56 w-44 rounded-[24px] object-cover object-top md:mx-0"
          alt="Portrait of Roby Firmansyah"
        />
        <p class="text-base leading-8 text-[#bdbdbd] sm:text-lg">
          {{ $t('about.summary') }}
        </p>
      </div>

      <section class="about-skills mb-14">
        <p class="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb829]">
          {{ $t('about.skills.title') }}
        </p>
        <div class="flex flex-wrap gap-2">
          <span v-for="skill in skills" :key="skill" class="about-skill">{{ skill }}</span>
        </div>
      </section>

      <EducationPanel />
      <AchievementsPanel />
    </div>
  </section>
</template>

<script lang="ts" setup>
import EducationPanel from './AboutSection-Education.vue'
import AchievementsPanel from './AboutSection-Achievements.vue'
import { useLocalizedData } from '@/composables/LocalizedData'

const { data: skills } = useLocalizedData<string[]>('about.skills.list')
</script>

<style scoped>
.about-skill {
  border: 1px solid #292929;
  border-radius: 9999px;
  padding: 0.35rem 0.75rem;
  color: #bdbdbd;
  font-size: 0.8rem;
  transition: border-color 180ms ease, color 180ms ease;
}

.about-skill:hover {
  border-color: #8052ff;
  color: #fff;
}
</style>
