<template>
  <div class="app">
    <Header @change-page="currentPage = $event" />
    <MainContent :page="currentPage" />
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import MainContent from './components/MainContent.vue'
import Footer from './components/Footer.vue'

const currentPage = ref('projects'); // default page

</script>

<style lang="scss">
@use './assets/App.scss';
</style>