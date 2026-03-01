<template>
  <header class="header">
    <div class="header__logo">
      <img class="header__logo_img" :src="logo" alt="MyProfile" />
    </div>

    <nav class="header__nav">
      <ul class="header__nav-list">
        <li class="header__nav-item" @click="navigate('projects')">作品</li>
        <li class="header__nav-item" @click="navigate('about')">關於我</li>
      </ul>
    </nav>

    <div class="header__actions">
      <!-- 明暗開關 -->
      <button
        class="header__theme-toggle"
        :class="{ 'header__theme-toggle--dark': isDark }"
        @click="toggleTheme"
        :aria-label="isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'"
      >
        <svg class="header__bulb-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
            <!-- 放射線（灯る時のみ） -->
          <g class="header__bulb-rays" stroke="currentColor" stroke-width="1.8" fill="none">
            <line x1="12" y1="0" x2="12" y2="-1.5"/>
            <line x1="4.22" y1="4.22" x2="3.15" y2="3.15"/>
            <line x1="19.78" y1="4.22" x2="20.85" y2="3.15"/>
            <line x1="1.5" y1="11" x2="0" y2="11"/>
            <line x1="22.5" y1="11" x2="24" y2="11"/>
          </g>
          <!-- ライト本体のフレーム -->
          <path class="header__bulb-outline" fill="none" stroke="currentColor" stroke-width="1.8" d="M9 21h6M10 17.5h4M12 3a6 6 0 0 1 6 6c0 2.5-1.5 4.5-3 5.5v1H9v-1C7.5 13.5 6 11.5 6 9a6 6 0 0 1 6-6z"/>
          <!-- ライト内部の色 -->
          <path class="header__bulb-fill" d="M12 4.5a4.5 4.5 0 0 1 4.5 4.5c0 2-1.2 3.6-2.5 4.5v1.5h-4V13.5C8.7 12.6 7.5 11 7.5 9A4.5 4.5 0 0 1 12 4.5z"/>
        </svg>
      </button>

      <!-- 語言選擇 -->
      <div class="header__lang" v-click-outside="closeLangMenu">
        <!-- 觸發 icon -->
        <div class="header__lang-trigger" @click="toggleLangMenu">
            <font-awesome-icon icon="fa-solid fa-language" />
        </div>

        <!-- 下拉選單 -->
        <Transition name="lang-menu">
          <ul class="header__lang-menu" v-show="isLangMenuOpen">
            <li
              v-for="lang in languages"
              :key="lang.code"
              class="header__lang-item"
              :class="{ 'header__lang-item--active': currentLang.code === lang.code }"
              @click="selectLang(lang)"
            >
              <span class="header__lang-flag">{{ lang.flag }}</span>
              <span class="header__lang-label">{{ lang.label }}</span>
            </li>
          </ul>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import logo from '../assets/Logo.png'

const emit = defineEmits(['change-page']);

const navigate = (page) => {
  emit('change-page', page);
};

const languages = [
  { code: 'zh', label: '繁體中文', flag: '🇹🇼' },
  { code: 'ja', label: '日本語',   flag: '🇯🇵' },
  { code: 'en', label: 'English',  flag: '🇺🇸' },
];

const currentLang = ref(languages[0]);
const isLangMenuOpen = ref(false);

const toggleLangMenu = () => {
  isLangMenuOpen.value = !isLangMenuOpen.value;
};

const closeLangMenu = () => {
  isLangMenuOpen.value = false;
};

const selectLang = (lang) => {
  currentLang.value = lang;
  isLangMenuOpen.value = false;
};

// テーマ切り替え
const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.dataset.theme = isDark.value ? 'dark' : '';
};

// v-click-outside directive
const vClickOutside = {
  mounted(el, binding) {
    el._clickOutsideHandler = (event) => {
      if (!el.contains(event.target)) {
        binding.value();
      }
    }
    document.addEventListener('click', el._clickOutsideHandler)
  },
  unmounted(el) {
    document.removeEventListener('click', el._clickOutsideHandler)
  },
};
</script>

<style lang="scss">
@use '../assets/Header.scss';
</style>