<template>
  <div class="language-picker relative inline-flex">
    <div
      v-if="langDropdown"
      class="absolute left-0 top-0 h-screen w-screen"
      @click="langDropdown = false"
    ></div>
    <div class="relative flex">
      <button
        id="states-button"
        @click="langDropdown = !langDropdown"
        :aria-expanded="langDropdown"
        aria-haspopup="true"
        aria-controls="dropdown-states"
        class="language-toggle dropdown-toggle z-10 inline-flex flex-shrink-0 items-center gap-x-2 rounded-full px-3 py-2 text-center text-xs font-semibold uppercase tracking-widest"
        type="button"
      >
        <component :is="selectedLanguageFlag" class="h-5 w-5 rounded-full shadow-sm transition hover:scale-110" />
        {{ selectedLanguage }}
        <ChevronIcon />
      </button>
      <div
        v-if="langDropdown"
        id="dropdown-states"
        class="language-menu absolute right-0 top-11 z-10 w-44 rounded-2xl p-1 shadow-xl"
      >
        <ul class="py-1 text-sm text-gray-200" aria-labelledby="states-button" role="menu">
          <li v-for="option in languageOptions" :key="option.language">
            <button
              type="button"
              role="menuitem"
              class="language-option flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm"
              @click="changeLanguage(option)"
            >
              <component :is="option.flagIcon" class="h-5 w-5 rounded-full shadow-sm transition hover:scale-110" /> {{ option.language }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import EnglishIcon from './icons/EnglishIcon.vue'
import BahasaIcon from './icons/BahasaIcon.vue'
import ChevronIcon from './icons/ChevronIcon.vue'
// import FrenchIcon from './icons/FrenchIcon.vue'
// import JapaneseIcon from './icons/JapaneseIcon.vue'

const langDropdown = ref(false)
const locale = useI18n()
const selectedLanguageFlag = shallowRef(locale.locale.value === 'id' ? BahasaIcon : EnglishIcon)
const selectedLanguage = ref(locale.locale.value.toUpperCase())
const languageOptions = [
  { language: 'English', flagIcon: EnglishIcon, code: 'en' },

  { language: 'Bahasa', flagIcon: BahasaIcon, code: 'id' }
  // { language: 'Français', flagIcon: FrenchIcon, code: 'fr' },
  // { language: 'Japanese', flagIcon: JapaneseIcon, code: 'jp' }
]
interface OptionObject {
  language: string
  flagIcon: any
  code: string
}
const changeLanguage = (option: OptionObject) => {
  selectedLanguage.value = option.code.toUpperCase()
  selectedLanguageFlag.value = option.flagIcon
  locale.locale.value = option.code.toLocaleLowerCase()
  langDropdown.value = false
}
</script>

<style scoped>
.language-toggle {
  color: #bdbdbd;
  transition: color 180ms ease;
}

.language-toggle:hover {
  color: #fff;
}

.language-menu {
  border: 1px solid #292929;
  background: #0b0b0b;
}

.language-option {
  color: #bdbdbd;
  text-align: left;
  transition: background-color 180ms ease, color 180ms ease;
}

.language-option:hover {
  background: #181818;
  color: #fff;
}
</style>
