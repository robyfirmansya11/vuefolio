<template>
  <div class="panel">
    <button
      v-if="toggleable"
      type="button"
      class="panel-toggle flex w-full items-center gap-3 py-5 text-left transition-colors"
      :aria-expanded="expanded"
      :aria-controls="panelId"
      @click="toggle"
    >
      <span class="panel-icon inline-flex text-[#8052ff]"><slot /></span>
      <span v-if="header" class="my-auto text-xl font-normal tracking-tight text-white sm:text-2xl">{{ header }}</span>
      <svg
        class="ms-auto h-5 w-5 shrink-0 text-[#9a9a9a] transition-transform duration-300"
        :class="expanded ? 'rotate-180' : ''"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="1.5"
        fill="none"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <div v-else class="flex items-center gap-3 py-5">
      <span class="inline-flex text-[#8052ff]"><slot /></span>
      <span class="text-xl font-normal tracking-tight text-white sm:text-2xl">{{ header }}</span>
    </div>
    <div
      :id="panelId"
      ref="content"
      class="panel-content overflow-hidden transition-all duration-500 ease-in-out"
      :style="{ maxHeight: maxHeight.valueOf() }"
    >
      <div class="pb-8 pt-2 text-[#bdbdbd]">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  header: {
    type: String,
    default: '',
    required: false
  },
  toggleable: {
    type: Boolean,
    default: true
  },
  expanded: {
    type: Boolean,
    default: false
  }
})

const expanded = ref(props.expanded)
const maxHeight = ref<string>('0')
const content = ref<HTMLElement | null>(null)
const { locale } = useI18n()
const panelId = computed(() => `panel-${props.header.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)

const calculateMaxHeight = () => {
  return content.value?.scrollHeight + 'px'
}

const toggle = () => {
  expanded.value = !expanded.value
  maxHeight.value = expanded.value ? calculateMaxHeight() : '0'
}

watch(
  () => props.expanded,
  () => {
    maxHeight.value = expanded.value ? calculateMaxHeight() : '0'
  }
)
watch(
  () => locale.value,
  () => {
    setTimeout(() => {
      maxHeight.value = expanded.value ? calculateMaxHeight() : '0'
    }, 100)
  }
)
onMounted(() => {
  maxHeight.value = expanded.value ? calculateMaxHeight() : '0'
})
</script>

<style></style>
