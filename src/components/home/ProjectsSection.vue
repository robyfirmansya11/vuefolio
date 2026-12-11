<template>
  <section id="projects" name="projects" class="projects-section">
    <div class="content">
      <h1 class="section__title">{{ $t('projects.title') }}</h1>
      <ul class="divide-y divide-white/10">
        <li v-for="project in main_projects" :key="project.name">
          <ProjectCard
            :name="project.name"
            :techstack="project.techstack"
            :image="project.image"
            :logos="project.logos"
            :description="project.description"
            :src="project.src"
            :url="project.url"
          />
        </li>
      </ul>
      <ul v-if="other_projects?.length" class="mt-12 grid gap-10 md:grid-cols-2">
        <li class="flex w-full" v-for="project in other_projects" :key="project.name">
          <ProjectCardSmall
            :name="project.name"
            :description="project.description"
            :src="project.src"
            :techstack="project.techstack"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts" setup>
import ProjectCard from './ProjectSection-Card.vue'
import ProjectCardSmall from './ProjectSection-AltCard.vue'
import type { ProjectEntry } from '@/types'
import { useLocalizedData } from '@/composables/LocalizedData'

const { data: main_projects } = useLocalizedData<ProjectEntry[]>('projects.main')
const { data: other_projects } = useLocalizedData<ProjectEntry[]>('projects.other')
</script>
