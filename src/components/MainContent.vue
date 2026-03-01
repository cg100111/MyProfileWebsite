<template>
  <main class="main-content">
    <Projects v-if="props.page === 'projects'" />
    <AboutMe v-else-if="props.page === 'about'" />
  </main>
</template>

<script setup>
import { defineProps } from 'vue'
import Projects from './Projects.vue'
import AboutMe from './AboutMe.vue'

const props = defineProps({
  page: {
    type: String,
    default: 'projects'
  }
});
// use props.page directly in template so it stays reactive
</script>

<style lang="scss">
@use '../assets/MainContent.scss';
</style>